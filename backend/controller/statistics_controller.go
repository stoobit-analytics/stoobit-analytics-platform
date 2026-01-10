package controller

import (
	"encoding/json"
	"net/http"
	"sort"
	"time"

	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/helper"
)

func (A APIController) PostWidgetsDataPiechart(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	widget, projectID := helper.GetWidgetData(w, r)
	events, err := helper.FilteredEvents(widget, projectID, A.DB)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	data := helper.AggregatePie(events, widget.Breakdown)
	sort.Slice(data, func(i, j int) bool {
		return *data[i].Name < *data[j].Name
	})

	json.NewEncoder(w).Encode(data)
}

type BarChartRes struct {
	Res string `json:"res"`
}

func (A APIController) PostWidgetsDataBarchart(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	widget, projectID := helper.GetWidgetData(w, r)

	query, args := helper.BuildChartDataQuery(widget, projectID)

	var res BarChartRes
	A.DB.QueryRow(query, args...).Scan(&res.Res)

	w.Write([]byte(res.Res))
}

func (A APIController) PostWidgetsDataNumber(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	widget, projectID := helper.GetWidgetData(w, r)
	events, err := helper.FilteredEvents(widget, projectID, A.DB)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(map[string]int{
		"count": len(events),
	})
}

func (A APIController) PostWidgetsDataLinechart(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	widget, projectID := helper.GetWidgetData(w, r)
	events, err := helper.FilteredEvents(widget, projectID, A.DB)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	startTime, _ := time.Parse(time.RFC3339, widget.StartTime)
	endTime, _ := time.Parse(time.RFC3339, widget.EndTime)

	result, format := helper.AggregateLine(events, widget.Breakdown, startTime, endTime)

	body := api.LineChartDto{Format: &format, DataPoints: &result}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(body)
}
