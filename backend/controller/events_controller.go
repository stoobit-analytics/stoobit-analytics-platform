package controller

import (
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"slices"
	"sort"
	"strings"

	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/helper"
	"github.com/stoobit-analytics-backend/types"
)

func (A APIController) PostEventsProjectidIndex(w http.ResponseWriter, r *http.Request, projectid string, index string) {

	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	filters, err := getFiltersData(w, r)
	if err != nil {
		fmt.Println(err)
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	var tags []types.Tag
	if filters.Filters != nil {
		for _, item := range *filters.Filters {
			tags = append(tags, types.Tag{
				Key:    item.Key,
				Values: item.Values,
			})
		}
	}
	var endTimeStr, startTimeStr string

	if filters.EndTime != nil {
		endTimeStr = filters.EndTime.String()
	} else {
		endTimeStr = ""
	}

	if filters.StartTime != nil {
		startTimeStr = filters.StartTime.String()
	} else {
		startTimeStr = ""
	}
	var wg types.Widget = types.Widget{EndTime: endTimeStr, StartTime: startTimeStr, UniqueUsers: *filters.UniqueUsers, Filters: tags}

	events, err := helper.GetFilteredEvents(wg, A.DB, w, userEmail, r)

	if err != nil {
		fmt.Println("Error getting events:", err)
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	sort.Slice(events, func(i, j int) bool {
		return events[i].Time.After(events[j].Time)
	})

	json, err := json.Marshal(events)
	if err != nil {
		w.WriteHeader(http.StatusConflict)
		return
	}

	w.WriteHeader(http.StatusOK)

	w.Header().Set("Content-Type", "application/json")
	w.Write([]byte(json))
}

func getFiltersData(w http.ResponseWriter, r *http.Request) (api.FilterDto, error) {
	var widget api.FilterDto
	err := json.NewDecoder(r.Body).Decode(&widget)
	if err != nil {
		http.Error(w, "Invalid widget JSON", http.StatusBadRequest)
		return api.FilterDto{}, err
	}

	return widget, nil
}

func (A APIController) GetMetricsKeysId(w http.ResponseWriter, r *http.Request, id string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	query := `
		SELECT 
    		jsonb_object_keys(defaultprops) AS key, 
    		'default' AS type
		FROM events
		WHERE project_id = $1

		UNION

		SELECT 
    		jsonb_object_keys(customprops) AS key, 
    		'custom' AS type
		FROM events
		WHERE project_id = $1;
	`

	rows, err := A.DB.Query(query, id)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	result := map[string][]string{
		"default": {},
		"custom":  {},
	}

	for rows.Next() {
		var key, typ string
		if err := rows.Scan(&key, &typ); err != nil {
			panic(err)
		}
		result[typ] = append(result[typ], key)
	}

	if err = rows.Err(); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}

func (A APIController) GetMetricsValuesIdKey(w http.ResponseWriter, r *http.Request, id string, key string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	query := `
    SELECT name, defaultprops, customprops
    FROM events
    WHERE project_id = $1;
`

	rows, err := A.DB.Query(query, id)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	result := map[string][]any{
		"events": {},
	}

	for rows.Next() {
		var name string
		var defaultJSON, customJSON []byte

		if err := rows.Scan(&name, &defaultJSON, &customJSON); err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}

		if !contains(result["events"], name) {
			result["events"] = append(result["events"], name)
		}

		var defaultProps map[string]any
		var customProps map[string]any

		if err := json.Unmarshal(defaultJSON, &defaultProps); err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		if err := json.Unmarshal(customJSON, &customProps); err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}

		for k, v := range defaultProps {
			if k != "lat" && k != "lon" && k != "user_id" {
				key := "default" + k
				if !contains(result[key], v) {
					result[key] = append(result[key], v)
				}
			}
		}

		for k, v := range customProps {
			key := "custom" + k
			if !contains(result[key], v) {
				result[key] = append(result[key], v)
			}
		}
	}

	if err := rows.Err(); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")

	if key == "name" {
		json.NewEncoder(w).Encode(result["events"])
	} else {
		json.NewEncoder(w).Encode(result[key])
	}
}

func contains(slice []any, val any) bool {
	return slices.Contains(slice, val)
}

func (A APIController) PostTrack(w http.ResponseWriter, r *http.Request) {
	apiKey := r.Header.Get("Authorization")

	projectID, err := helper.GetProjectID(apiKey, A.DB)
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}

	var events []types.Event
	if err := json.NewDecoder(r.Body).Decode(&events); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}

	ipData := loadIPData(r)
	for _, event := range events {
		if err := helper.CreateEvent(A.DB, projectID, event, ipData); err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
	}

	w.WriteHeader(http.StatusOK)
}

func loadIPData(r *http.Request) map[string]any {
	clientIP := getClientIP(r)
	// fmt.Println("Client IP:", clientIP)

	resp, err := http.Get(fmt.Sprintf("http://ip-api.com/json/%s?fields=continent,country,regionName,city,zip,lat,lon", clientIP))
	if err != nil {
		return nil
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil
	}

	var data map[string]any
	if err := json.Unmarshal(body, &data); err != nil {
		return nil
	}

	if val, ok := data["regionName"]; ok {
		data["region"] = val
		delete(data, "regionName")
	}

	// fmt.Println("IP Data:", data)
	return data
}

func getClientIP(r *http.Request) string {
	// Cloudflare
	if ip := r.Header.Get("CF-Connecting-IP"); ip != "" {
		return ip
	}

	// Fallbacks
	if ip := r.Header.Get("X-Forwarded-For"); ip != "" {
		return strings.Split(ip, ",")[0]
	}
	if ip := r.Header.Get("X-Real-IP"); ip != "" {
		return ip
	}
	ip, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return ip
}
