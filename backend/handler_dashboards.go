package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
)

func createDashboardApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	var body []byte
	r.Body.Read(body)
	fmt.Print(body)
	var dashboard Dashboard
	err := json.Unmarshal(body, &dashboard)
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}

	if createDashboard(db, dashboard) == nil {
		w.WriteHeader(http.StatusOK)
	}

}

func getDashboardsApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	dashboards, err := getDashboards(db, "")

	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}
	w.WriteHeader(http.StatusOK)
	json, err := json.Marshal(dashboards)
	w.Write([]byte(json))

}
