package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/lib/pq"
	"github.com/stoobit-analytics-backend/types"
)

func getWidgetData(w http.ResponseWriter, r *http.Request) (types.Widget, string) {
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

func filteredEvents(widget types.Widget, projectID string, db *sql.DB) ([]types.Event, error) {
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
