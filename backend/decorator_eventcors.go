package main

import (
	"database/sql"
	"net/http"
)

func withAppCORS(handler func(db *sql.DB, w http.ResponseWriter, r *http.Request), db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, CF-Connecting-IP, Accept, X-Requested-With, Origin")
		w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		handler(db, w, r)
	}
}
