package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

type RegistrationData struct {
	Name string `json:"name"`
}

func register(db *sql.DB, w http.ResponseWriter, r *http.Request) {
	email, password, _ := r.BasicAuth()

	var data RegistrationData
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}

	if exists, err := userExists(db, email); err != nil || exists {
		w.WriteHeader(http.StatusConflict)
		return
	}

	hashedPassword, _ := hashPassword(password)
	createUser(db, data.Name, email, hashedPassword)

	token := createJWTToken(email)

	w.WriteHeader(http.StatusOK)
	w.Write([]byte(`{ "token": "` + token + `" }`))
}
