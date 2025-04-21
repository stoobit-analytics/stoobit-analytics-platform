package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
)

func createDashboardApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {

	r.ParseForm()
	var dashboard Dashboard
	dashboard.Name = r.Form.Get("name")
	dashboard.ProjectId = r.Form.Get("project_id")
	dashboard.Widgets = r.FormValue("widgets")
	if dashboard.Name == "" || dashboard.ProjectId == "" || dashboard.Widgets == "" {
		w.WriteHeader(http.StatusConflict)
		return
	}
	valid, _ := validProjectId(db, dashboard.ProjectId, user)
	if !valid {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	if createDashboard(db, dashboard) == nil {
		w.WriteHeader(http.StatusOK)
	} else {
		w.WriteHeader(http.StatusConflict)
	}

}

// curl -i "localhost:3456/getdashboards" -d "project_id=47f36015-db1c-44f2-a231-9d93c32f3ec7" --header "Content-Type: application/x-www-form-urlencoded"
func getDashboardsApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	r.ParseForm()
	valid, _ := validProjectId(db, r.Form.Get("project_id"), user)
	if !valid {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	dashboards, err := getDashboards(db, r.Form.Get("project_id"), user)
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}
	json, err := json.Marshal(dashboards)
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}
	w.WriteHeader(http.StatusOK)

	w.Write([]byte(json))
}

// curl -i "localhost:3456/deletedashboard?dashboard_id=332323c3-af78-4c99-a466-3509f15f1f4c" --header "Content-Type: application/x-www-form-urlencoded"
func deleteDashboardApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	r.ParseForm()
	valid, _ := validDashboardId(db, r.Form.Get("dashboard_id"), user)
	fmt.Println(valid)
	if !valid {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	_, err := deleteDashboard(db, r.Form.Get("dashboard_id"))
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}
	w.WriteHeader(http.StatusOK)
}
