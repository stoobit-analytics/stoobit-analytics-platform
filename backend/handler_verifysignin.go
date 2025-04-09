package main

import (
	"database/sql"
	"net/http"
)

func verifySignIn(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	w.WriteHeader(200)
}
