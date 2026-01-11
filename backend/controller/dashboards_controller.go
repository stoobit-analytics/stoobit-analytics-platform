package controller

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"

	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/helper"
	"github.com/stoobit-analytics-backend/types"
)

func (A APIController) PostCreatedashboard(w http.ResponseWriter, r *http.Request) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	var dashboard types.Dashboard

	err := json.NewDecoder(r.Body).Decode(&dashboard)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	if dashboard.Name == "" || dashboard.ProjectId == "" {
		w.WriteHeader(http.StatusConflict)
		return
	}

	valid, _ := helper.ValidProjectId(A.DB, dashboard.ProjectId, userEmail)
	if !valid {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	if id, err := helper.CreateDashboard(A.DB, dashboard); err == nil {
		response := map[string]string{
			"id": id,
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(response)
	} else {
		w.WriteHeader(http.StatusConflict)
	}
}

func (A APIController) GetGetdashboardsProjectid(w http.ResponseWriter, r *http.Request, projectid string) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	dashboards, err := helper.GetDashboards(A.DB, projectid, userEmail)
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

	w.Write(json)
}

func (A APIController) DeleteDeletedashboard(w http.ResponseWriter, r *http.Request, params api.DeleteDeletedashboardParams) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	valid, _ := helper.ValidDashboardId(A.DB, params.DashboardId, userEmail)
	if !valid {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	_, err := helper.DeleteDashboard(A.DB, params.DashboardId)
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}
	w.WriteHeader(http.StatusOK)
}

func (A APIController) PostIdNewWidget(w http.ResponseWriter, r *http.Request, id string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	body, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "Failed to read request body", http.StatusBadRequest)
		return
	}
	defer r.Body.Close()

	var widgets [][]types.Widget
	err = json.Unmarshal(body, &widgets)
	if err != nil {
		fmt.Println(err)
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	widgetsJSON, err := json.Marshal(widgets)
	if err != nil {
		http.Error(w, "Failed to encode widgets", http.StatusInternalServerError)
		return
	}

	_, err = A.DB.Exec(`
        UPDATE dashboards
        SET widgets = $1
        WHERE id = $2
    `, widgetsJSON, id)
	if err != nil {
		http.Error(w, "Failed to update dashboard", http.StatusInternalServerError)
		fmt.Println(err)
		return
	}

	w.WriteHeader(http.StatusOK)
}

func (A APIController) GetDashboardsIdWidgets(w http.ResponseWriter, r *http.Request, id string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	var widgets json.RawMessage
	query := `
   	SELECT widgets
   	FROM dashboards
   	WHERE id = $1
	`

	err := A.DB.QueryRow(query, id).Scan(&widgets)

	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(widgets); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}

func (A APIController) GetWidgetsMapsToken(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"token": "eyJraWQiOiJIUDdQODJYODkyIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzQ5MTM4MzAxLCJvcmlnaW4iOiIqLnN0b29iaXQuY29tIn0.vouXnHf3f3qwz8PhWmyXh1-dz59jmX6XYADenWwmaHT8i1wekPJBlZEWJitSRIMfEhtTzWcpAxBCOrIAalDmSA",
	})
}
