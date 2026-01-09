package main

//
//import (
//	"database/sql"
//	"net/http"
//)
//
//func userdata(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	query := "SELECT name FROM users WHERE email = $1"
//
//	var name string
//	err := db.QueryRow(query, user).Scan(&name)
//	if err != nil {
//
//	}
//
//	w.Write([]byte(`{ "name": "` + name + `",  "email": "` + user + `"}`))
//}
