package main

import (
	"database/sql"
	"fmt"
	"net/http"
	"time"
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
		cookie := http.Cookie{
			Name:     "token",
			Value:    token,
			SameSite: http.SameSiteLaxMode,
			HttpOnly: true,
			Expires:  time.Now().Add(time.Hour * 168),
		}
		http.SetCookie(w, &cookie)
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{ "token": "` + token + `" }`))
	} else {
		w.WriteHeader(http.StatusUnauthorized)
	}
	fmt.Print("signin")
}
