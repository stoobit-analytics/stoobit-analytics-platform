package main

import (
	"database/sql"
	"fmt"
	"net/http"
	"time"
)

func signIn(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	user, password, _ := r.BasicAuth()
	fmt.Println("login")

	hash, _ := hashPassword(password)

	hashed := getPasswordFromDB(user)
	fmt.Print(hashed)
	if !verifyPassword(password, hash) {
		w.WriteHeader(401)
	} else {
		jwtToken := createJWTToken(user, hash)
		cookie := http.Cookie{
			Name:     "token",
			Value:    jwtToken,
			Expires:  time.Now().Add(60 * 1000 * 1000),
			HttpOnly: true,
		}
		http.SetCookie(w, &cookie)
		w.Write([]byte(jwtToken))
	}
}
