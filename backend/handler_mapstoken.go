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
			"token": "eyJraWQiOiI3MkhHRzk1RFpSIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzUwMjc3MDczLCJleHAiOjE3NTA5MjExOTl9.y9q2Wobt8e79UXduqJNFWMwxl0QNxgY14BlM5XLTUUMJlhSG9hQMrjwxhI0oVomLhu36tmuXBA2sFtH-N1Wt4Q",
		})
	}
}
