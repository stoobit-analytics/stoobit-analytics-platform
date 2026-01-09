package helper

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/lib/pq"
	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/types"
)

func GetWidgetData(w http.ResponseWriter, r *http.Request) (types.Widget, string) {
	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		http.Error(w, "Could not parse form", http.StatusBadRequest)
		return types.Widget{}, ""
	}

	projectID := r.FormValue("projectid")
	widgetJSON := r.FormValue("widget")

	var widget types.Widget
	err = json.Unmarshal([]byte(widgetJSON), &widget)
	if err != nil {
		http.Error(w, "Invalid widget JSON", http.StatusBadRequest)
		return types.Widget{}, ""
	}

	return widget, projectID
}

func FilteredEvents(widget types.Widget, projectID string, db *sql.DB) ([]types.Event, error) {
	start, _ := time.Parse(time.RFC3339, widget.StartTime)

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

	args := []any{projectID, start, widget.EndTime}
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
		return make([]types.Event, 0), err
	}
	defer rows.Close()

	var events []types.Event
	for rows.Next() {
		var e types.Event
		if err := rows.Scan(&e.ID, &e.Name, &e.Time, &e.DefaultProps, &e.CustomProps); err != nil {
			return make([]types.Event, 0), err
		}
		events = append(events, e)
	}

	return events, nil
}

// PIE CHART
func AggregatePie(events []types.Event, breakdown string) []api.PieChartDto {
	data := make(map[string]int)

	switch {
	case breakdown == "name":
		for _, e := range events {
			data[e.Name]++
		}

	case strings.HasPrefix(breakdown, "default"):
		key := breakdown[len("default"):]
		for _, e := range events {
			var props map[string]any
			if err := json.Unmarshal(e.DefaultProps, &props); err != nil {
				return make([]api.PieChartDto, 0)
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				data[value]++
			}
		}

	case strings.HasPrefix(breakdown, "custom"):
		key := breakdown[len("custom"):]
		for _, e := range events {
			var props map[string]any
			if err := json.Unmarshal(e.CustomProps, &props); err != nil {
				return make([]api.PieChartDto, 0)
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				data[value]++
			}
		}

	default:
		return make([]api.PieChartDto, 0)
	}

	result := make([]api.PieChartDto, 0)
	for key := range data {
		count := data[key]
		result = append(result, api.PieChartDto{Name: &key, Count: &count})
	}

	return result
}

// BAR CHART
func BuildChartDataQuery(w types.Widget, project_id string) (string, []any) {
	args := []any{}
	sql := ""

	q, a, _ := generateFilteredTable(w, project_id)
	sql += q
	args = append(args, a...)

	breakDown, argBreakdown := getBreakDown(w.Breakdown, len(args)+1)
	if len(argBreakdown) > 0 {
		args = append(args, argBreakdown)
	}

	secondBreakDown, argSecondBreakdown := getBreakDown(w.Group.Key, len(args)+1)
	if len(argSecondBreakdown) > 0 {
		args = append(args, argSecondBreakdown)
	}

	if len(argSecondBreakdown) > 0 {
		sql += fmt.Sprintf(
			`SELECT jsonb_agg(
     jsonb_build_object(
       'key', groupKey,
       'values', values
     )
   ) AS result
FROM (
  SELECT
    groupKey,
    jsonb_agg(
      jsonb_build_object(
        'key', bd,
        'value', event_count
      )
    ) AS values
  FROM (
    SELECT
      %v as groupKey,`, secondBreakDown,
		)

		sql += fmt.Sprintf(
			`%v AS bd,
    COUNT(*) AS event_count
  FROM filtered
  WHERE %v IS NOT NULL AND %v IS NOT NULL
  GROUP BY groupKey, bd
  ORDER BY groupKey, bd
) counted
GROUP BY groupKey
ORDER BY groupKey
) grouped;`, breakDown, secondBreakDown, breakDown)
	} else {
		sql += fmt.Sprintf(
			`SELECT jsonb_agg(
         jsonb_build_object(
           'key', '',
           'values', COALESCE(values, '[]'::jsonb)
         )
       ) AS result
FROM (
  SELECT
    jsonb_agg(
      jsonb_build_object(
        'key', bd,
        'value', event_count
      )
    ) AS values
  FROM (
    SELECT
      %v as bd,`, breakDown,
		)

		sql += fmt.Sprintf(`
      COUNT(*) AS event_count
    FROM filtered
  	WHERE %v IS NOT NULL
    GROUP BY bd
	ORDER BY bd
  ) as subquery);`, breakDown)
	}

	return sql, args
}

func getBreakDown(s string, index int) (string, string) {
	arg := ""
	breakDown := ""
	switch {
	case s == "name":
		breakDown = "name"
	case strings.HasPrefix(s, "default"):
		breakDown = fmt.Sprintf("defaultprops->>$%v", index)
		a, _ := strings.CutPrefix(s, "default")
		arg = a
	case strings.HasPrefix(s, "custom"):
		breakDown = fmt.Sprintf("customprops->>$%v", index)
		a, _ := strings.CutPrefix(s, "custom")
		arg = a
	default:
	}
	return breakDown, arg
}

func generateFilteredTable(widget types.Widget, projectID string) (string, []any, error) {
	queryPrefix := "WITH filtered as (SELECT id, name, time, defaultProps, customProps"
	querySuffix := "ORDER BY time"
	if widget.UniqueUsers {
		queryPrefix = "WITH filtered as (SELECT DISTINCT ON (defaultProps ->> 'user_id') id, name, time, defaultProps, customProps"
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

	query += "\n" + querySuffix + ") "
	return query, args, nil
}

// LINE CHART
func AggregateLine(events []types.Event, breakdown string, start, end time.Time) (map[string][]api.TimelinePoint, string) {
	duration := end.Sub(start)

	points, format := dataPoints(start, end, duration)
	grouped := make(map[string][]types.Event)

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
				return make(map[string][]api.TimelinePoint), ""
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
				return make(map[string][]api.TimelinePoint), ""
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				grouped[value] = append(grouped[value], e)
			}
		}

	default:
		return make(map[string][]api.TimelinePoint), format
	}

	data := make(map[string][]api.TimelinePoint)

	for key, events := range grouped {
		eventpoints := make([]api.TimelinePoint, len(points))
		copy(eventpoints, points)

		for i := range eventpoints {
			for j := range events {
				if matchTime(*eventpoints[i].Date, events[j].Time, duration) {
					*eventpoints[i].Count++
				}
			}
		}

		data[key] = eventpoints
	}

	return data, format
}

func dataPoints(start, end time.Time, duration time.Duration) ([]api.TimelinePoint, string) {
	var points []api.TimelinePoint
	var format string

	start = start.Truncate(time.Hour)
	end = end.Truncate(time.Second)

	switch {
	case duration.Hours() <= 72:
		// Per hour
		format = "hour"
		for t := start; !t.After(end); t = t.Add(time.Hour) {
			points = append(points, api.TimelinePoint{
				Count: new(int),
				Date:  &t,
			})
		}

	case duration.Hours() <= 24*30:
		// Per day
		format = "day"

		start = time.Date(start.Year(), start.Month(), start.Day(), 0, 0, 0, 0, start.Location())
		end = time.Date(end.Year(), end.Month(), end.Day(), 23, 59, 59, int(time.Second-time.Nanosecond), end.Location())
		for t := start; !t.After(end); t = t.AddDate(0, 0, 1) {
			points = append(points, api.TimelinePoint{
				Count: new(int),
				Date:  &t,
			})
		}

	case duration.Hours() <= 24*30*6:
		// Per week
		format = "week"

		start = time.Date(start.Year(), start.Month(), start.Day(), 0, 0, 0, 0, start.Location())
		end = time.Date(end.Year(), end.Month(), end.Day(), 23, 59, 59, int(time.Second-time.Nanosecond), end.Location())
		for t := start; !t.After(end); t = t.AddDate(0, 0, 7) {
			points = append(points, api.TimelinePoint{
				Count: new(int),
				Date:  &t,
			})
		}

	default:
		format = "month"

		start = time.Date(start.Year(), start.Month(), 1, 0, 0, 0, 0, start.Location())
		end = time.Date(end.Year(), end.Month(), 1, 0, 0, 0, 0, end.Location())
		for t := start; !t.After(end); t = t.AddDate(0, 1, 0) {
			points = append(points, api.TimelinePoint{
				Count: new(int),
				Date:  &t,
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
