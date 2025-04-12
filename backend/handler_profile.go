package main

import (
	"database/sql"
	"fmt"
	"net/http"
)

func profile(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {

	w.WriteHeader(200)
	json := fmt.Sprintf(`{ "user": %v, "email": %v }`, `"test"`, `"`+user+`"`)
	w.Write([]byte(json))
}
