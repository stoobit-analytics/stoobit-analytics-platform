package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"sort"
	"strings"
	"time"

	"github.com/lib/pq"
)

type DataPoint struct {
	Label string `json:"label"`
	Count int    `json:"count"`
	Date  string `json:"date"` // für Sortierung
}

func linechartData(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		http.Error(w, "Could not parse form", http.StatusBadRequest)
		return
	}

	projectID := r.FormValue("projectid")
	widgetJSON := r.FormValue("widget")

	var widget Widget
	err = json.Unmarshal([]byte(widgetJSON), &widget)
	if err != nil {
		http.Error(w, "Invalid widget JSON", http.StatusBadRequest)
		return
	}

	queryPrefix := "SELECT id, name, time, defaultProps, customProps"
	querySuffix := "ORDER BY time"
	if widget.UniqueUsers {
		queryPrefix = "SELECT DISTINCT ON (defaultProps ->> 'user_id') id, name, time, defaultProps, customProps"
		querySuffix = "ORDER BY (defaultProps ->> 'user_id'), time"
	}

	query := fmt.Sprintf(`
        %s
        FROM events 
        WHERE project_id = $1
          AND time BETWEEN $2 AND $3
    `, queryPrefix)

	args := []any{projectID, widget.StartTime, widget.EndTime}
	argIndex := 4

	for _, filter := range widget.Filters {
		switch {
		case filter.Key == "name":
			query += fmt.Sprintf(" AND name = ANY($%d)", argIndex)
			args = append(args, pq.Array(filter.Values))
			argIndex++

		case strings.HasPrefix(filter.Key, "default"):
			key := strings.TrimPrefix(filter.Key, "default")
			query += fmt.Sprintf(" AND defaultProps ->> $%d = ANY($%d)", argIndex, argIndex+1)
			args = append(args, key, pq.Array(filter.Values))
			argIndex += 2

		case strings.HasPrefix(filter.Key, "custom"):
			key := strings.TrimPrefix(filter.Key, "custom")
			query += fmt.Sprintf(" AND customProps ->> $%d = ANY($%d)", argIndex, argIndex+1)
			args = append(args, key, pq.Array(filter.Values))
			argIndex += 2
		}
	}

	query += "\n" + querySuffix

	rows, err := db.Query(query, args...)
	if err != nil {
		http.Error(w, "DB query error", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var events []Event
	for rows.Next() {
		var e Event
		if err := rows.Scan(&e.ID, &e.Name, &e.Time, &e.DefaultProps, &e.CustomProps); err != nil {
			http.Error(w, "DB scan error", http.StatusInternalServerError)
			return
		}
		events = append(events, e)
	}

	startTime, _ := time.Parse(time.RFC3339, widget.StartTime)
	endTime, _ := time.Parse(time.RFC3339, widget.EndTime)

	result := aggregate(events, widget.Breakdown, startTime, endTime)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}

func aggregate(events []Event, breakdown string, start, end time.Time) map[string][]DataPoint {
	result := make(map[string]map[string]int)

	duration := end.Sub(start)
	var layout string
	var bucketFunc func(t time.Time) string

	switch {
	case duration.Hours() <= 72: // ≤ 3 Tage
		layout = "Jan 2 15h"
		bucketFunc = func(t time.Time) string {
			return t.Format(layout)
		}
	case duration.Hours() <= 24*30: // ≤ 30 Tage
		layout = "Jan 2"
		bucketFunc = func(t time.Time) string {
			return t.Format(layout)
		}
	case duration.Hours() <= 24*30*6: // ≤ 6 Monate
		bucketFunc = func(t time.Time) string {
			year, week := t.ISOWeek()
			return fmt.Sprintf("KW %02d %d", week, year)
		}
	default: // > 6 Monate
		layout = "Jan 2006"
		bucketFunc = func(t time.Time) string {
			return t.Format(layout)
		}
	}

	for _, e := range events {
		var key string

		switch {
		case breakdown == "name":
			key = e.Name

		case strings.HasPrefix(breakdown, "default"):
			propKey := strings.TrimPrefix(breakdown, "default")
			var defaultMap map[string]any
			json.Unmarshal(e.DefaultProps, &defaultMap)
			if val, ok := defaultMap[propKey]; ok {
				key = fmt.Sprintf("%v", val)
			} else {
				key = "undefined"
			}

		case strings.HasPrefix(breakdown, "custom"):
			propKey := strings.TrimPrefix(breakdown, "custom")
			var customMap map[string]any
			json.Unmarshal(e.CustomProps, &customMap)
			if val, ok := customMap[propKey]; ok {
				key = fmt.Sprintf("%v", val)
			} else {
				key = "undefined"
			}
		default:
			key = "unknown"
		}

		bucket := bucketFunc(e.Time)
		if result[key] == nil {
			result[key] = make(map[string]int)
		}
		result[key][bucket]++
	}

	final := make(map[string][]DataPoint)
	for k, timeMap := range result {
		var points []DataPoint
		for label, count := range timeMap {
			var t time.Time
			switch {
			case strings.HasPrefix(label, "KW "):
				var week, year int
				fmt.Sscanf(label, "KW %d %d", &week, &year)
				t = isoWeekStart(year, week)
			case strings.Contains(label, "h"):
				t, _ = time.Parse("Jan 2 15h", label)
				t = t.AddDate(start.Year()-t.Year(), 0, 0)
			case strings.Contains(label, " "):
				layout := "Jan 2"
				if strings.Contains(label, "20") {
					layout = "Jan 2006"
				}
				t, _ = time.Parse(layout, label)
				t = t.AddDate(start.Year()-t.Year(), 0, 0)
			default:
				t = time.Time{}
			}

			points = append(points, DataPoint{
				Label: label,
				Count: count,
				Date:  t.Format(time.RFC3339),
			})
		}

		sort.Slice(points, func(i, j int) bool {
			return points[i].Date < points[j].Date
		})
		final[k] = points
	}

	return final
}

func isoWeekStart(year, week int) time.Time {
	jan4 := time.Date(year, 1, 4, 0, 0, 0, 0, time.UTC)
	isoWeekStart := jan4.AddDate(0, 0, (week-1)*7)

	for isoWeekStart.Weekday() != time.Monday {
		isoWeekStart = isoWeekStart.AddDate(0, 0, -1)
	}
	return isoWeekStart
}
