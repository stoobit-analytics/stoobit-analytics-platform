package main

import (
	"database/sql"
	"net/http"
	"time"
)

func signOut(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	cookie := http.Cookie{
		Name:     "token",
		Value:    "",
		Expires:  time.Unix(0, 0),
		MaxAge:   -1,
		SameSite: http.SameSiteLaxMode,
		HttpOnly: true,
		Path:     "/",
	}

	http.SetCookie(w, &cookie)
	w.Write([]byte("logout"))
}
