package main

import (
	"database/sql"
	"net/http"
)

func signIn(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	email, password, _ := r.BasicAuth()

	hashedPassword, err := getUserPassword(db, email)
	if err != nil {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	if verifyPassword(password, hashedPassword) {
		token := createJWTToken(email)

		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{ "token": "` + token + `" }`))
	} else {
		w.WriteHeader(http.StatusUnauthorized)
	}
}
