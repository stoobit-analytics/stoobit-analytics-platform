package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
)

func loadChartData(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	var widget Widget

	err := json.NewDecoder(r.Body).Decode(&widget)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}
	data, err := getChartData(widget, db)
	fmt.Println(data)
	w.Write([]byte(""))
	return
}

func getChartData(widget Widget, db *sql.DB) ([]int64, error) {
	query := "Select count(id) as n from events group by $1"

	rows, err := db.Query(query, widget.Breakdown)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var events []int64

	for rows.Next() {
		var n int64
		if err := rows.Scan(
			&n,
		); err != nil {
			return events, err
		}

		events = append(events, n)
	}

	if err = rows.Err(); err != nil {
		return events, err
	}
	return events, nil
}
