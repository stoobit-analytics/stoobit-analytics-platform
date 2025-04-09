package main

import (
	"database/sql"
	"net/http"
	"strings"
)

func verifySignIn(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	if authHeader == "" {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	if !strings.HasPrefix(authHeader, "Bearer ") {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	token := strings.TrimPrefix(authHeader, "Bearer ")
	if !isJWTTokenValid(token) {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	w.WriteHeader(200)
}
