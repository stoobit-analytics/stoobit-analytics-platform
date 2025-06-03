package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/lib/pq"
)

type DataPoint struct {
	Count int    `json:"count"`
	Date  string `json:"date"`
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
	var points []DataPoint
	duration := end.Sub(start)

	switch {
	case duration.Hours() <= 72:
		// Pro Stunde
		for t := start; t.Before(end); t = t.Add(time.Hour) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t.Format(time.RFC3339),
			})
		}
	case duration.Hours() <= 24*30:
		// Pro Tag
		for t := start; t.Before(end); t = t.AddDate(0, 0, 1) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t.Format("2006-01-02"),
			})
		}
	case duration.Hours() <= 24*30*6:
		// Pro Woche
		for t := start; t.Before(end); t = t.AddDate(0, 0, 7) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t.Format("2006-01-02"),
			})
		}
	default:
		// Pro Monat
		for t := start; t.Before(end); t = t.AddDate(0, 1, 0) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t.Format("2006-01"),
			})
		}
	}

	grouped := make(map[string][]Event)

	switch {
	case breakdown == "name":
		for _, e := range events {
			grouped[e.Name] = append(grouped[e.Name], e)
		}

	case strings.HasPrefix(breakdown, "default"):
		key := breakdown[len("default"):]
		for _, e := range events {
			var props map[string]any
			if err := json.Unmarshal(e.DefaultProps, &props); err != nil {
				return nil
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				grouped[value] = append(grouped[value], e)
			}
		}

	case strings.HasPrefix(breakdown, "custom"):
		key := breakdown[len("custom"):]
		for _, e := range events {
			var props map[string]any
			if err := json.Unmarshal(e.CustomProps, &props); err != nil {
				return nil
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				grouped[value] = append(grouped[value], e)
			}
		}

	default:
		return nil
	}

	data := make(map[string][]DataPoint)
	for key := range grouped {
		data[key] = points
	}

	print(data)
	return data
}
