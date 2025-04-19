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

Id         string    `json:"id"`
	User       string    `json:"user"`
	Image      string    `json:"image"`
	Platforms  []string  `json:"platforms"`
	Created_at time.Time `json:"created_at"`
	Name       string    `json:"name"`
	Apikey     string    `json:"apikey"`
}
func newProject(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
w.Header().Get("platforms")
w.Header().Get("platforms")

}

func removeProject(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	
id := w.Header().Get("id")
deleted, _ := deledeleteProject(db, id)
w.WriteHeader(deleted ? http.StatusOK : http.StatusInternalServerError)

}