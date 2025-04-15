package main

import (
	"database/sql"
	"net/http"
)

func verifySignIn(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	w.WriteHeader(200)
}
