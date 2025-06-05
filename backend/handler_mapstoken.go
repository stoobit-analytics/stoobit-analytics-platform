package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

func mapstoken(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	domain := r.Host

	w.Header().Set("Content-Type", "application/json")
	if domain == "analytics.stoobit.com" {
		json.NewEncoder(w).Encode(map[string]string{
			"token": "eyJraWQiOiJIUDdQODJYODkyIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzQ5MTM4MzAxLCJvcmlnaW4iOiIqLnN0b29iaXQuY29tIn0.vouXnHf3f3qwz8PhWmyXh1-dz59jmX6XYADenWwmaHT8i1wekPJBlZEWJitSRIMfEhtTzWcpAxBCOrIAalDmSA",
		})
	} else {
		json.NewEncoder(w).Encode(map[string]string{
			"token": "eyJraWQiOiJLQlBTWUg4OFdKIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzQ5MTM5MjkyLCJleHAiOjE3NDk3OTc5OTl9.8BobhkaM-tTJZPWAv6_6gjCtD18HnOT7WdhQQhdmEohdEtrvVa17_dU_pzyKExK3eEeH-0wknX6UzeieTXAGSg",
		})
	}
}
