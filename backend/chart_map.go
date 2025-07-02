package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

func mapWidget(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	widget, projectID := getWidgetData(w, r)
	events, err := filteredEvents(widget, projectID, db)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(events)
}
