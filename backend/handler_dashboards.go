package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"fmt"
//	"net/http"
//
//	"github.com/gorilla/mux"
//	"github.com/stoobit-analytics-backend/helper"
//	"github.com/stoobit-analytics-backend/types"
//)
//
//func createDashboardApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	var dashboard types.Dashboard
//
//	err := json.NewDecoder(r.Body).Decode(&dashboard)
//	if err != nil {
//		http.Error(w, "Invalid JSON", http.StatusBadRequest)
//		return
//	}
//
//	if dashboard.Name == "" || dashboard.ProjectId == "" {
//		w.WriteHeader(http.StatusConflict)
//		return
//	}
//
//	valid, _ := helper.ValidProjectId(db, dashboard.ProjectId, user)
//	if !valid {
//		w.WriteHeader(http.StatusUnauthorized)
//		return
//	}
//	if id, err := helper.CreateDashboard(db, dashboard); err == nil {
//		response := map[string]string{
//			"id": id,
//		}
//		fmt.Print(err)
//
//		w.Header().Set("Content-Type", "application/json")
//		json.NewEncoder(w).Encode(response)
//	} else {
//		w.WriteHeader(http.StatusConflict)
//	}
//
//}
//
//// curl -i "localhost:3456/getdashboards" -d "project_id=47f36015-db1c-44f2-a231-9d93c32f3ec7" --header "Content-Type: application/x-www-form-urlencoded"
//func getDashboardsApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	vars := mux.Vars(r)
//	id := vars["projectid"]
//
//	dashboards, err := helper.GetDashboards(db, id, user)
//	if err != nil {
//		w.WriteHeader(http.StatusConflict)
//		return
//	}
//	json, err := json.Marshal(dashboards)
//	if err != nil {
//		w.WriteHeader(http.StatusConflict)
//		return
//	}
//	w.WriteHeader(http.StatusOK)
//
//	w.Write([]byte(json))
//}
//
//// curl -i "localhost:3456/deletedashboard?dashboard_id=332323c3-af78-4c99-a466-3509f15f1f4c" --header "Content-Type: application/x-www-form-urlencoded"
//func deleteDashboardApi(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	r.ParseForm()
//	valid, _ := helper.ValidDashboardId(db, r.Form.Get("dashboard_id"), user)
//	if !valid {
//		w.WriteHeader(http.StatusNotFound)
//		return
//	}
//	_, err := helper.DeleteDashboard(db, r.Form.Get("dashboard_id"))
//	if err != nil {
//		w.WriteHeader(http.StatusConflict)
//		return
//	}
//	w.WriteHeader(http.StatusOK)
//}
//
//func loadWidgets(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	vars := mux.Vars(r)
//	id := vars["id"]
//
//	var widgets json.RawMessage
//	query := `
//   	SELECT widgets
//   	FROM dashboards
//   	WHERE id = $1
//	`
//
//	err := db.QueryRow(query, id).Scan(&widgets)
//
//	if err != nil {
//		w.WriteHeader(http.StatusNotFound)
//		return
//	}
//
//	w.Header().Set("Content-Type", "application/json")
//	if err := json.NewEncoder(w).Encode(widgets); err != nil {
//		http.Error(w, err.Error(), http.StatusInternalServerError)
//	}
//
//}
