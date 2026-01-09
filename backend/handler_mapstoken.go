package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"net/http"
//)
//
//func mapstoken(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	w.Header().Set("Content-Type", "application/json")
//	if clientURL == "https://analytics.stoobit.com" {
//		json.NewEncoder(w).Encode(map[string]string{
//			"token": "eyJraWQiOiJIUDdQODJYODkyIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzQ5MTM4MzAxLCJvcmlnaW4iOiIqLnN0b29iaXQuY29tIn0.vouXnHf3f3qwz8PhWmyXh1-dz59jmX6XYADenWwmaHT8i1wekPJBlZEWJitSRIMfEhtTzWcpAxBCOrIAalDmSA",
//		})
//	} else {
//		json.NewEncoder(w).Encode(map[string]string{
//			"token": "eyJraWQiOiJSRjNUMzc0VFgzIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzUzMTk4OTE3LCJleHAiOjE3NTM4NTg3OTl9.bdxqxojui2qf5l4C3V6TNCN1A81iZ4CTlMSEWEibZrBxzX160DZejmgvreh_OmlEsdDerOG7Aeqrta0Nm27Ebw",
//		})
//	}
//}
