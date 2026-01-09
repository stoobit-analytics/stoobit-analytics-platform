package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"fmt"
//	"net/http"
//	"sort"
//
//	"github.com/stoobit-analytics-backend/helper"
//	"github.com/stoobit-analytics-backend/types"
//)
//
//func events(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	filters := getFiltersData(w, r)
//
//	var wg types.Widget = types.Widget{EndTime: filters.EndTime, StartTime: filters.StartTime, UniqueUsers: filters.UniqueUsers, Filters: filters.Filters}
//
//	events, err := helper.GetFilteredEvents(wg, db, w, user, r)
//	fmt.Print(events)
//
//	if err != nil {
//		fmt.Println("Error getting events:", err)
//		w.WriteHeader(http.StatusInternalServerError)
//		return
//	}
//
//	sort.Slice(events, func(i, j int) bool {
//		return events[i].Time.After(events[j].Time)
//	})
//
//	json, err := json.Marshal(events)
//	if err != nil {
//		w.WriteHeader(http.StatusConflict)
//		return
//	}
//
//	w.WriteHeader(http.StatusOK)
//
//	w.Header().Set("Content-Type", "application/json")
//	w.Write([]byte(json))
//}
//
//func getFiltersData(w http.ResponseWriter, r *http.Request) Filters {
//	var widget Filters
//	err := json.NewDecoder(r.Body).Decode(&widget)
//	if err != nil {
//		http.Error(w, "Invalid widget JSON", http.StatusBadRequest)
//		return Filters{}
//	}
//
//	return widget
//}
//
//type Filters struct {
//	UniqueUsers bool `json:"unique_users"`
//
//	Filters []types.Tag `json:"filters"`
//
//	StartTime string `json:"start_time"`
//	EndTime   string `json:"end_time"`
//}
