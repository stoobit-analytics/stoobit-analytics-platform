package main

import (
	"database/sql"
	"fmt"
	"net/http"

	"github.com/stoobit-analytics-backend/helper"
)

func withAuthenticatedCORS(handler func(db *sql.DB, w http.ResponseWriter, r *http.Request, user string), db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", clientURL)
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Credentials", "true")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		cookie, err := r.Cookie("token")
		if err != nil {
			w.WriteHeader(http.StatusUnauthorized)
			fmt.Println("missing token cookie")
			return
		}
		token := cookie.Value
		if !helper.IsJWTTokenValid(token) {
			w.WriteHeader(http.StatusUnauthorized)
			return
		}
		handler(db, w, r, helper.GetUserFromJWT(token))
	}
}

/*
Cors function to test api endpoints. Authentication is skipped. !Should not be used in production mode.!
*/
func withAuthenticatedCORSTest(handler func(db *sql.DB, w http.ResponseWriter, r *http.Request, user string), db *sql.DB, user string) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", clientURL)
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Credentials", "true")

		handler(db, w, r, user)
	}
}
