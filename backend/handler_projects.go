package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

func projects(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	w.Header().Set("Content-Type", "application/json")
	projects, err := getProjects(db, user)
	if err != nil {
		w.WriteHeader(404)
		return
	}
	w.WriteHeader(200)

	json, _ := json.Marshal(projects)
	w.Write([]byte(json))
}
