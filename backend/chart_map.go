package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
)

func mapWidget(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	widget, projectID := getWidgetData(w, r)

	if widget.Breakdown == "" {
		json.NewEncoder(w).Encode([]Event{})
	}

	events, err := filteredEvents(widget, projectID, db)

	if len(events) == 0 {
		json.NewEncoder(w).Encode([]Event{})
	}

	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	fmt.Println(len(events))
	json.NewEncoder(w).Encode(events)
}
