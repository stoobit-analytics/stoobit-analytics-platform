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
		time := time.Now().Add(time.Hour * 24)
		cookie := http.Cookie{
			Name:     "token",
			Value:    token,
			SameSite: http.SameSiteLaxMode,
			HttpOnly: true,
			Expires:  time,
		}

		cookie2 := http.Cookie{
			Name:     "signedin",
			Value:    "true",
			SameSite: http.SameSiteLaxMode,
			Expires:  time,
			Path:     "/",
		}

		http.SetCookie(w, &cookie)
		http.SetCookie(w, &cookie2)
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{ "token": "` + token + `" }`))
	} else {
		w.WriteHeader(http.StatusUnauthorized)
	}
	fmt.Print("signin")
}
