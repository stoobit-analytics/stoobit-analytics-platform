package main

import (
	"database/sql"
	"encoding/json"
	"net/http"

	"github.com/stoobit-analytics-backend/helper"
	"github.com/stoobit-analytics-backend/types"
)

func mapWidget(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	widget, projectID := helper.GetWidgetData(w, r)

	if widget.Breakdown == "" {
		json.NewEncoder(w).Encode([]types.Event{})
	}

	events, err := helper.FilteredEvents(widget, projectID, db)

	if len(events) == 0 {
		json.NewEncoder(w).Encode([]types.Event{})
	}

	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(events)
}
