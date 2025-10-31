package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"
)

type LineChartResult struct {
	TimelinePoints map[string][]TimelinePoint `json:"data_points"`
	Format         string                     `json:"format"`
}

type TimelinePoint struct {
	Count int       `json:"count"`
	Date  time.Time `json:"date"`
}

func linechartData(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	widget, projectID := getWidgetData(w, r)
	events, err := filteredEvents(widget, projectID, db)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	startTime, _ := time.Parse(time.RFC3339, widget.StartTime)
	endTime, _ := time.Parse(time.RFC3339, widget.EndTime)

	result, format := aggregateLine(events, widget.Breakdown, startTime, endTime)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(LineChartResult{TimelinePoints: result, Format: format})
}

func aggregateLine(events []Event, breakdown string, start, end time.Time) (map[string][]TimelinePoint, string) {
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
				return make(map[string][]TimelinePoint), ""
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
				return make(map[string][]TimelinePoint), ""
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				grouped[value] = append(grouped[value], e)
			}
		}

	default:
		return make(map[string][]TimelinePoint), format
	}

	data := make(map[string][]TimelinePoint)

	// Optimized: Process events once and update corresponding points
	// Instead of O(points * events), we now do O(events + points)
	for key, eventList := range grouped {
		eventpoints := make([]TimelinePoint, len(points))
		copy(eventpoints, points)

		// Create a map from time bucket to index for O(1) lookup
		// Use original points to ensure correct bucket mappings
		timeToIndex := make(map[string]int, len(points))
		for i, point := range points {
			timeToIndex[getTimeBucket(point.Date, duration)] = i
		}

		// Single pass through events
		for _, event := range eventList {
			bucket := getTimeBucket(event.Time, duration)
			if idx, exists := timeToIndex[bucket]; exists {
				eventpoints[idx].Count++
			}
		}

		data[key] = eventpoints
	}

	return data, format
}

// Helper function to get time bucket key for an event
func getTimeBucket(t time.Time, duration time.Duration) string {
	switch {
	case duration.Hours() <= 72:
		// Hour bucket
		return t.Truncate(time.Hour).Format(time.RFC3339)
	case duration.Hours() <= 24*30:
		// Day bucket
		return time.Date(t.Year(), t.Month(), t.Day(), 0, 0, 0, 0, t.Location()).Format(time.RFC3339)
	case duration.Hours() <= 24*30*6:
		// Week bucket
		y, w := t.ISOWeek()
		return fmt.Sprintf("%d-W%02d", y, w)
	default:
		// Month bucket
		return time.Date(t.Year(), t.Month(), 1, 0, 0, 0, 0, t.Location()).Format(time.RFC3339)
	}
}

func dataPoints(start, end time.Time, duration time.Duration) ([]TimelinePoint, string) {
	var points []TimelinePoint
	var format string

	start = start.Truncate(time.Hour)
	end = end.Truncate(time.Second)

	switch {
	case duration.Hours() <= 72:
		// Per hour
		format = "hour"
		for t := start; !t.After(end); t = t.Add(time.Hour) {
			points = append(points, TimelinePoint{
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
			points = append(points, TimelinePoint{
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
			points = append(points, TimelinePoint{
				Count: 0,
				Date:  t,
			})
		}

	default:
		format = "month"

		start = time.Date(start.Year(), start.Month(), 1, 0, 0, 0, 0, start.Location())
		end = time.Date(end.Year(), end.Month(), 1, 0, 0, 0, 0, end.Location())
		for t := start; !t.After(end); t = t.AddDate(0, 1, 0) {
			points = append(points, TimelinePoint{
				Count: 0,
				Date:  t,
			})
		}
	}

	return points, format
}

func matchTime(a, b time.Time, duration time.Duration) bool {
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
