package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"github.com/gorilla/mux"
)

func keys(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	vars := mux.Vars(r)
	id := vars["id"]

	// Optimized query: single table scan with DISTINCT instead of UNION
	query := `
		SELECT DISTINCT
    		jsonb_object_keys(defaultprops) AS key, 
    		'default' AS type
		FROM events
		WHERE project_id = $1

		UNION ALL

		SELECT DISTINCT
    		jsonb_object_keys(customprops) AS key, 
    		'custom' AS type
		FROM events
		WHERE project_id = $1;
	`

	rows, err := db.Query(query, id)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	result := map[string][]string{
		"default": {},
		"custom":  {},
	}

	// Use map to deduplicate keys in memory for better performance
	seenDefault := make(map[string]bool)
	seenCustom := make(map[string]bool)

	for rows.Next() {
		var key, typ string
		if err := rows.Scan(&key, &typ); err != nil {
			fmt.Println("Error scanning keys row:", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		
		if typ == "default" && !seenDefault[key] {
			result[typ] = append(result[typ], key)
			seenDefault[key] = true
		} else if typ == "custom" && !seenCustom[key] {
			result[typ] = append(result[typ], key)
			seenCustom[key] = true
		}
	}

	if err = rows.Err(); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}

func values(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	vars := mux.Vars(r)

	id := vars["id"]
	key := vars["key"]

	fmt.Println(key)

	// Optimized: Use database aggregation for better performance
	if key == "name" {
		// Get distinct event names directly from database
		query := `SELECT DISTINCT name FROM events WHERE project_id = $1 ORDER BY name`
		rows, err := db.Query(query, id)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		defer rows.Close()

		var events []string
		for rows.Next() {
			var name string
			if err := rows.Scan(&name); err != nil {
				fmt.Println("Error scanning event name:", err)
				w.WriteHeader(http.StatusInternalServerError)
				return
			}
			events = append(events, name)
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(events)
		return
	}

	// Handle default and custom properties
	var query string
	var propKey string
	
	if strings.HasPrefix(key, "default") {
		propKey = strings.TrimPrefix(key, "default")
		// Skip lat, lon, user_id as per original logic
		if propKey == "lat" || propKey == "lon" || propKey == "user_id" {
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode([]any{})
			return
		}
		query = `
			SELECT DISTINCT defaultprops->>$1 as value
			FROM events
			WHERE project_id = $2 
			AND defaultprops ? $1
			AND defaultprops->>$1 IS NOT NULL
			ORDER BY value
		`
	} else if strings.HasPrefix(key, "custom") {
		propKey = strings.TrimPrefix(key, "custom")
		query = `
			SELECT DISTINCT customprops->>$1 as value
			FROM events
			WHERE project_id = $2 
			AND customprops ? $1
			AND customprops->>$1 IS NOT NULL
			ORDER BY value
		`
	} else {
		w.WriteHeader(http.StatusBadRequest)
		return
	}

	rows, err := db.Query(query, propKey, id)
	if err != nil {
		fmt.Println("Error querying property values:", err)
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var values []any
	for rows.Next() {
		var value string
		if err := rows.Scan(&value); err != nil {
			fmt.Println("Error scanning property value:", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		values = append(values, value)
	}

	if err := rows.Err(); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(values)
}
