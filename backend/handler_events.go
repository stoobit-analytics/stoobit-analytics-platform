package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"sort"
)

func events(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {

	events, err := getEvents(db, r, user)

	if err != nil {
		fmt.Println("Error getting events:", err)
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	sort.Slice(events, func(i, j int) bool {
		return events[i].Time.After(events[j].Time)
	})

	json, err := json.Marshal(events)
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}

	w.WriteHeader(http.StatusOK)

	w.Header().Set("Content-Type", "application/json")
	w.Write([]byte(json))
}
