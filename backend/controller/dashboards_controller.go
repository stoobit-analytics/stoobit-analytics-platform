package controller

import (
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"

	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/helper"
	"github.com/stoobit-analytics-backend/mapper"
	"github.com/stoobit-analytics-backend/types"
)

func (A APIController) PostCreatedashboard(w http.ResponseWriter, r *http.Request) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	var dashboard api.DashboardNewDto

	err := json.NewDecoder(r.Body).Decode(&dashboard)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	hasProjectAccess, _ := helper.UserHasProjectAccess(A.DB, dashboard.ProjectId, userEmail)
	if !hasProjectAccess {
		fmt.Println("User " + userEmail + " unsuccessfully tried to access a project.")
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	d, err := helper.CreateDashboard(A.DB, dashboard.ProjectId, dashboard.Title, dashboard.Subtitle, dashboard.UrlId)
	if err != nil {
		fmt.Println(err)
		w.WriteHeader(http.StatusConflict)
		return
	}

	dto := mapper.ToDashboardDto(*d)
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(dto)
}

func (A APIController) GetDashboardsDashboardUrlId(w http.ResponseWriter, r *http.Request, dashboardUrlId string) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	var dashboard, err = helper.GetDashboardByUrlId(A.DB, dashboardUrlId)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			w.WriteHeader(http.StatusNotFound)
			return
		}
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	hasProjectAccess, _ := helper.UserHasProjectAccess(A.DB, dashboard.ProjectId, userEmail)
	if !hasProjectAccess {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	sections, _ := helper.GetDashboardSectionsByDashboardId(A.DB, dashboard.Id)

	dto := mapper.ToDashboardExpandedDto(dashboard, sections)
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(dto)
}

func (A APIController) AddDashboardSection(w http.ResponseWriter, r *http.Request, dashboardUrlId string) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	var dashboard, err = helper.GetDashboardByUrlId(A.DB, dashboardUrlId)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			w.WriteHeader(http.StatusNotFound)
			return
		}
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	hasProjectAccess, _ := helper.UserHasProjectAccess(A.DB, dashboard.ProjectId, userEmail)
	if !hasProjectAccess {
		fmt.Println("User " + userEmail + " unsuccessfully tried to access a project.")
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	var body api.DashboardSectionNewDto

	err = json.NewDecoder(r.Body).Decode(&body)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	_, _ = helper.CreateDashboardSection(A.DB, dashboard.Id, body.Title)
	sections, _ := helper.GetDashboardSectionsByDashboardId(A.DB, dashboard.Id)

	dto := mapper.ToDashboardExpandedDto(dashboard, sections)
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(dto)
}

func (A APIController) AddDashboardSectionWidget(w http.ResponseWriter, r *http.Request, dashboardUrlId string, params api.AddDashboardSectionWidgetParams) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	var dashboard, err = helper.GetDashboardByUrlId(A.DB, dashboardUrlId)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			w.WriteHeader(http.StatusNotFound)
			return
		}
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	hasProjectAccess, _ := helper.UserHasProjectAccess(A.DB, dashboard.ProjectId, userEmail)
	if !hasProjectAccess {
		fmt.Println("User " + userEmail + " unsuccessfully tried to access a project.")
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	section, _ := helper.GetDashboardSectionById(A.DB, params.DashboardSectionId)

	var body api.WidgetDto
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	if err := helper.AddWidgetToSection(A.DB, section.Id, body); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	sections, err := helper.GetDashboardSectionsByDashboardId(A.DB, dashboard.Id)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	dto := mapper.ToDashboardExpandedDto(dashboard, sections)
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(dto)
}

func (A APIController) GetGetdashboardsProjectid(w http.ResponseWriter, r *http.Request, projectid string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	dashboards, err := helper.GetDashboards(A.DB, projectid)
	if err != nil {
		fmt.Println(err)
		w.WriteHeader(http.StatusConflict)
		return
	}

	dtos := mapper.ToDashboardDtos(dashboards)
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(dtos)
}

func (A APIController) DeleteDashboard(w http.ResponseWriter, r *http.Request, dashboardUrlId string) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	dashboard, err := helper.GetDashboardByUrlId(A.DB, dashboardUrlId)
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	hasProjectAccess, _ := helper.UserHasProjectAccess(A.DB, dashboard.ProjectId, userEmail)
	if !hasProjectAccess {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	_, err = helper.DeleteDashboard(A.DB, dashboard.Id)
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
