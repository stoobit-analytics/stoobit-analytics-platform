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
