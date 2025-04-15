package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

func track(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	apiKey := r.Header.Get("Authorization")
	projectID, err := getProjectID(apiKey, db)
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}

	var events []Event
	if err := json.NewDecoder(r.Body).Decode(&events); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}

	for _, event := range events {
		if err := createEvent(db, projectID, event); err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
	}

	w.WriteHeader(http.StatusOK)
}
