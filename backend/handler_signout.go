package main

import (
	"database/sql"
	"net/http"
)

func signOut(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	cookie := http.Cookie{
		Name:     "token",
		Value:    "",
		SameSite: http.SameSiteLaxMode,
		HttpOnly: true,
	}
	http.SetCookie(w, &cookie)
	w.Write([]byte("logout"))
}
