package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

func events(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	events, err := getEvents(db, r, user)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")

	json, err := json.Marshal(events)
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}

	w.WriteHeader(http.StatusOK)
	w.Write([]byte(json))
}
