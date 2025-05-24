package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)

func loadChartData(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	var widget Widget

	err := json.NewDecoder(r.Body).Decode(&widget)

	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		fmt.Print(err)
		return
	}
	ok, _ := validProjectId(db, widget.ProjectId.String(), user)
	if !ok {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	data, _ := getChartData(widget, db)
	fmt.Println(data)
	json.NewEncoder(w).Encode(data)
}

func getChartData(widget Widget, db *sql.DB) ([]PieChartRes, error) {

	query := ""
	var args []any
	var index int = 1
	var breakDownInd = index
	index += 1
	table := "events"

	if widget.UniqueUsers {
		query += `WITH unique_user_events AS (
			SELECT DISTINCT ON (defaultprops->>'user_id') *
			FROM events
			WHERE 1=1) `
		table = "unique_user_events"
	}
	if strings.HasPrefix(widget.Breakdown, "default") {
		query += fmt.Sprintf("Select COUNT(id), defaultprops->>$%v as name from %v where 1=1", breakDownInd, table)
		a, _ := strings.CutPrefix(widget.Breakdown, "default")

		args = append(args, a)
	} else if strings.HasPrefix(widget.Breakdown, "custom") {
		query += fmt.Sprintf("Select COUNT(id), customprops->>$%v as name from %v where 1=1", breakDownInd, table)
		a, _ := strings.CutPrefix(widget.Breakdown, "custom")

		args = append(args, a)
	} else {
		if !isValidColumn(widget.Breakdown) {
			return nil, nil
		}
		index -= 1
		query += fmt.Sprintf("Select COUNT(id), %v as name from %v where 1=1", widget.Breakdown, table)
	}
	query += fmt.Sprintf(" and project_id = $%v", index)
	index += 1
	args = append(args, widget.ProjectId)
	for _, v := range widget.Filters {
		values := v.Values

		if strings.HasPrefix(v.Key, "default") {
			propInd := index
			index += 1
			placeholders := make([]string, len(values))
			for i := range values {
				placeholders[i] = fmt.Sprintf("$%d", index)
				index += 1
			}

			// Baue die SQL-Abfrage
			query += fmt.Sprintf(" AND defaultprops->> $%v IN (%s)", propInd, strings.Join(placeholders, ","))

			// Füge die Werte als Argumente hinzu
			s, _ := strings.CutPrefix(v.Key, "default")
			args = append(args, s)
			for _, value := range values {
				args = append(args, value)
			}

			// Update index für die nächsten Platzhalter
		} else if strings.HasPrefix(v.Key, "custom") {
			propInd := index
			index += 1
			placeholders := make([]string, len(values))
			for i := range values {
				placeholders[i] = fmt.Sprintf("$%d", index)
				index += 1
			}

			// Baue die SQL-Abfrage
			query += fmt.Sprintf(" AND customprops->> $%v IN (%s)", propInd, strings.Join(placeholders, ","))

			// Füge die Werte als Argumente hinzu
			s, _ := strings.CutPrefix(v.Key, "custom")
			args = append(args, s)
			for _, value := range values {
				args = append(args, value)
			}
		} else {
			if !isValidColumn(widget.Breakdown) {
				return nil, nil
			}
			placeholders := make([]string, len(values))
			for i := range values {
				placeholders[i] = fmt.Sprintf("$%d", index)
				index += 1
			}
			for _, value := range values {
				args = append(args, value)
			}
			query += fmt.Sprintf(" and %v in (%v)", v.Key, strings.Join(placeholders, ","))
		}
	}
	query += fmt.Sprintf(" and time between %v and %v", "$"+fmt.Sprint(index), "$"+fmt.Sprint(index+1))
	index += 2
	args = append(args, widget.StartTime, widget.EndTime)

	if strings.HasPrefix(widget.Breakdown, "default") {
		query += fmt.Sprintf(" group by defaultprops->>$%v", breakDownInd)

	} else if strings.HasPrefix(widget.Breakdown, "custom") {
		query += fmt.Sprintf(" group by customprops->>$%v", breakDownInd)

	} else {
		if !isValidColumn(widget.Breakdown) {
			return nil, nil
		}
		query += fmt.Sprintf(" group by %v", widget.Breakdown)
	}

	fmt.Println(query)
	fmt.Println(args)

	rows, err := db.Query(query, args...)
	if err != nil {
		fmt.Println(err)
		return nil, err
	}
	if widget.Breakdown == "" {
		return nil, err
	}
	defer rows.Close()

	var events []PieChartRes

	for rows.Next() {
		var p PieChartRes
		if err := rows.Scan(
			&p.Count,
			&p.Name,
		); err != nil {
			return events, err
		}

		events = append(events, p)
	}

	if err = rows.Err(); err != nil {
		return events, err
	}
	return events, nil
}

func isValidColumn(s string) bool {
	var c = map[string]struct{}{
		"name": {},
		"time": {},
	}
	_, ok := c[s]
	return ok
}

type PieChartRes struct {
	Name  string `json:"name"`
	Count int    `json:"count"`
}
