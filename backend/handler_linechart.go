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

type Result struct {
	DataPoints map[string][]DataPoint `json:"data_points"`
	Format     string                 `json:"format"`
}

type DataPoint struct {
	Count int       `json:"count"`
	Date  time.Time `json:"date"`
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

	result, format := aggregate(events, widget.Breakdown, startTime, endTime)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(Result{DataPoints: result, Format: format})
}

func aggregate(events []Event, breakdown string, start, end time.Time) (map[string][]DataPoint, string) {
	duration := end.Sub(start)

	points, format := dataPoints(start, end, duration)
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
				return make(map[string][]DataPoint), ""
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
				return make(map[string][]DataPoint), ""
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				grouped[value] = append(grouped[value], e)
			}
		}

	default:
		return make(map[string][]DataPoint), format
	}

	data := make(map[string][]DataPoint)

	fmt.Println(end)
	fmt.Println("---")

	for i := range points {
		fmt.Println(points[i])
	}

	for key, events := range grouped {
		eventpoints := make([]DataPoint, len(points))
		copy(eventpoints, points)

		for i := range eventpoints {
			for j := range events {
				if matchTime(eventpoints[i].Date, events[j].Time, duration) {
					eventpoints[i].Count++
				}
			}
		}

		data[key] = eventpoints
	}

	return data, format
}

func dataPoints(start, end time.Time, duration time.Duration) ([]DataPoint, string) {
	var points []DataPoint
	var format string

	start = start.Truncate(time.Hour)
	end = end.Truncate(time.Second)

	switch {
	case duration.Hours() <= 72:
		// Per hour
		format = "hour"
		for t := start; !t.After(end); t = t.Add(time.Hour) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t.Truncate(time.Hour),
			})
		}

	case duration.Hours() <= 24*30:
		// Per day
		format = "day"

		start = time.Date(start.Year(), start.Month(), start.Day(), 0, 0, 0, 0, start.Location())
		end = time.Date(end.Year(), end.Month(), end.Day(), 23, 59, 59, int(time.Second-time.Nanosecond), end.Location())
		for t := start; !t.After(end); t = t.AddDate(0, 0, 1) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t,
			})
		}

	case duration.Hours() <= 24*30*6:
		// Per week
		format = "week"

		start = time.Date(start.Year(), start.Month(), start.Day(), 0, 0, 0, 0, start.Location())
		end = time.Date(end.Year(), end.Month(), end.Day(), 23, 59, 59, int(time.Second-time.Nanosecond), end.Location())
		for t := start; !t.After(end); t = t.AddDate(0, 0, 7) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t,
			})
		}

	default:
		format = "month"

		start = time.Date(start.Year(), start.Month(), 1, 0, 0, 0, 0, start.Location())
		end = time.Date(end.Year(), end.Month(), 1, 0, 0, 0, 0, end.Location())
		for t := start; !t.After(end); t = t.AddDate(0, 1, 0) {
			points = append(points, DataPoint{
				Count: 0,
				Date:  t,
			})
		}
	}

	return points, format
}

func matchTime(a, b time.Time, duration time.Duration) bool {
	a = a.UTC()
	b = b.UTC()

	switch {
	case duration.Hours() <= 72:
		return a.Year() == b.Year() &&
			a.Month() == b.Month() &&
			a.Day() == b.Day() &&
			a.Hour() == b.Hour()

	case duration.Hours() <= 24*30:
		return a.Year() == b.Year() &&
			a.Month() == b.Month() &&
			a.Day() == b.Day()

	case duration.Hours() <= 24*30*6:
		y1, w1 := a.ISOWeek()
		y2, w2 := b.ISOWeek()
		return y1 == y2 && w1 == w2

	default:
		return a.Year() == b.Year() && a.Month() == b.Month()
	}
}
