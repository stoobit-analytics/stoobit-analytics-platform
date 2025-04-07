package main

import (
	"fmt"
	"net/http"
	"time"
)

func SignIn(w http.ResponseWriter, r *http.Request) {
	user, password, _ := r.BasicAuth()
	fmt.Println("login")

	hash, _ := HashPassword(password)

	hashed := GetPasswordFromDB(user)
	fmt.Print(hashed)
	if !VerifyPassword(password, hash) {
		w.WriteHeader(401)
	} else {
		jwtToken := CreateJWTToken(user, hash)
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
