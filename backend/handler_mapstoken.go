package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

func mapstoken(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	w.Header().Set("Content-Type", "application/json")
	if clientURL == "https://analytics.stoobit.com" {
		json.NewEncoder(w).Encode(map[string]string{
			"token": "eyJraWQiOiJIUDdQODJYODkyIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzQ5MTM4MzAxLCJvcmlnaW4iOiIqLnN0b29iaXQuY29tIn0.vouXnHf3f3qwz8PhWmyXh1-dz59jmX6XYADenWwmaHT8i1wekPJBlZEWJitSRIMfEhtTzWcpAxBCOrIAalDmSA",
		})
	} else {
		json.NewEncoder(w).Encode(map[string]string{
			"token": "eyJraWQiOiI4ODNLUDhEVlVaIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzUxMzg5NDY0LCJleHAiOjE3NTIwNDQzOTl9.bBShG6tZNbx1pSqa-HCgBpOoOoA3-I-RP7YUcYWvHzZcQYmRLx3bE-_TZBP7JCSA0IHKGuBlkEDJL-3bbwcVGw",
		})
	}
}
