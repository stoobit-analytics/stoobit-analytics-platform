package main

import (
	"database/sql"
	"fmt"
	"net/http"
)

func profile(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {

	w.WriteHeader(200)
	username, _ := getUserName(db, user)
	json := fmt.Sprintf(`{ "user": %v, "email": %v }`, `"`+username+`"`, `"`+user+`"`)
	w.Write([]byte(json))
}

func deleteProfile(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	if deleteAccount(db, user) {
		cookie := http.Cookie{
			Name:     "token",
			Value:    "",
			SameSite: http.SameSiteLaxMode,
			HttpOnly: true,
		}
		http.SetCookie(w, &cookie)
		w.WriteHeader(http.StatusOK)
	} else {
		w.WriteHeader(http.StatusConflict)
	}
}
