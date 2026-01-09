package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"fmt"
//	"io"
//	"net"
//	"net/http"
//	"strings"
//
//	"github.com/stoobit-analytics-backend/helper"
//	"github.com/stoobit-analytics-backend/types"
//)
//
//func track(db *sql.DB, w http.ResponseWriter, r *http.Request) {
//	apiKey := r.Header.Get("Authorization")
//
//	projectID, err := helper.GetProjectID(apiKey, db)
//	if err != nil {
//		w.WriteHeader(http.StatusNotFound)
//		return
//	}
//
//	var events []types.Event
//	if err := json.NewDecoder(r.Body).Decode(&events); err != nil {
//		w.WriteHeader(http.StatusBadRequest)
//		return
//	}
//
//	ipData := loadIPData(r)
//	for _, event := range events {
//		if err := helper.createEvent(db, projectID, event, ipData); err != nil {
//			w.WriteHeader(http.StatusInternalServerError)
//			return
//		}
//	}
//
//	w.WriteHeader(http.StatusOK)
//}
//
//func loadIPData(r *http.Request) map[string]any {
//	clientIP := getClientIP(r)
//	// fmt.Println("Client IP:", clientIP)
//
//	resp, err := http.Get(fmt.Sprintf("http://ip-api.com/json/%s?fields=continent,country,regionName,city,zip,lat,lon", clientIP))
//	if err != nil {
//		return nil
//	}
//	defer resp.Body.Close()
//
//	body, err := io.ReadAll(resp.Body)
//	if err != nil {
//		return nil
//	}
//
//	var data map[string]any
//	if err := json.Unmarshal(body, &data); err != nil {
//		return nil
//	}
//
//	if val, ok := data["regionName"]; ok {
//		data["region"] = val
//		delete(data, "regionName")
//	}
//
//	// fmt.Println("IP Data:", data)
//	return data
//}
//
//func getClientIP(r *http.Request) string {
//	// Cloudflare
//	if ip := r.Header.Get("CF-Connecting-IP"); ip != "" {
//		return ip
//	}
//
//	// Fallbacks
//	if ip := r.Header.Get("X-Forwarded-For"); ip != "" {
//		return strings.Split(ip, ",")[0]
//	}
//	if ip := r.Header.Get("X-Real-IP"); ip != "" {
//		return ip
//	}
//	ip, _, err := net.SplitHostPort(r.RemoteAddr)
//	if err != nil {
//		return r.RemoteAddr
//	}
//	return ip
//}
