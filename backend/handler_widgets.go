package main

import (
	"database/sql"
	"io"
	"net/http"

	"github.com/gorilla/mux"
)

func addWidget(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	vars := mux.Vars(r)
	id := vars["dashboardid"]

	result, _ := io.ReadAll(r.Body)

	err := newWidget(
		db,
		string(result),
		id,
		user,
	)
	if err == nil {
		w.WriteHeader(200)
		return
	}
	w.WriteHeader(http.StatusBadRequest)
}
