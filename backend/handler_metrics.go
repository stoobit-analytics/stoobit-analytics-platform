package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"fmt"
//	"net/http"
//
//	"slices"
//
//	"github.com/gorilla/mux"
//)
//
//func keys(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	vars := mux.Vars(r)
//	id := vars["id"]
//
//	query := `
//		SELECT
//    		jsonb_object_keys(defaultprops) AS key,
//    		'default' AS type
//		FROM events
//		WHERE project_id = $1
//
//		UNION
//
//		SELECT
//    		jsonb_object_keys(customprops) AS key,
//    		'custom' AS type
//		FROM events
//		WHERE project_id = $1;
//	`
//
//	rows, err := db.Query(query, id)
//	if err != nil {
//		w.WriteHeader(http.StatusInternalServerError)
//		return
//	}
//	defer rows.Close()
//
//	result := map[string][]string{
//		"default": {},
//		"custom":  {},
//	}
//
//	for rows.Next() {
//		var key, typ string
//		if err := rows.Scan(&key, &typ); err != nil {
//			panic(err)
//		}
//		result[typ] = append(result[typ], key)
//	}
//
//	if err = rows.Err(); err != nil {
//		w.WriteHeader(http.StatusInternalServerError)
//		return
//	}
//
//	w.Header().Set("Content-Type", "application/json")
//	json.NewEncoder(w).Encode(result)
//}
//
//func values(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	vars := mux.Vars(r)
//
//	id := vars["id"]
//	key := vars["key"]
//
//	query := `
//    SELECT name, defaultprops, customprops
//    FROM events
//    WHERE project_id = $1;
//`
//
//	rows, err := db.Query(query, id)
//	if err != nil {
//		w.WriteHeader(http.StatusInternalServerError)
//		return
//	}
//	defer rows.Close()
//
//	result := map[string][]any{
//		"events": {},
//	}
//
//	for rows.Next() {
//		var name string
//		var defaultJSON, customJSON []byte
//
//		if err := rows.Scan(&name, &defaultJSON, &customJSON); err != nil {
//			w.WriteHeader(http.StatusInternalServerError)
//			return
//		}
//
//		if !contains(result["events"], name) {
//			result["events"] = append(result["events"], name)
//		}
//
//		var defaultProps map[string]any
//		var customProps map[string]any
//
//		if err := json.Unmarshal(defaultJSON, &defaultProps); err != nil {
//			w.WriteHeader(http.StatusInternalServerError)
//			return
//		}
//		if err := json.Unmarshal(customJSON, &customProps); err != nil {
//			w.WriteHeader(http.StatusInternalServerError)
//			return
//		}
//
//		for k, v := range defaultProps {
//			if k != "lat" && k != "lon" && k != "user_id" {
//				key := "default" + k
//				if !contains(result[key], v) {
//					result[key] = append(result[key], v)
//				}
//			}
//		}
//
//		for k, v := range customProps {
//			key := "custom" + k
//			if !contains(result[key], v) {
//				result[key] = append(result[key], v)
//			}
//		}
//	}
//
//	if err := rows.Err(); err != nil {
//		w.WriteHeader(http.StatusInternalServerError)
//		return
//	}
//
//	w.Header().Set("Content-Type", "application/json")
//
//	fmt.Println(key)
//
//	if key == "name" {
//		json.NewEncoder(w).Encode(result["events"])
//	} else {
//		json.NewEncoder(w).Encode(result[key])
//	}
//}
//
//func contains(slice []any, val any) bool {
//	return slices.Contains(slice, val)
//}
