package main

import (
	"database/sql"
	"net/http"
)

func signOut(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("logout"))
}
