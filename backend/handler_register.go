package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"net/http"
//
//	"github.com/stoobit-analytics-backend/helper"
//)
//
//func register(db *sql.DB, w http.ResponseWriter, r *http.Request) {
//	email, password, _ := r.BasicAuth()
//
//	var data RegistrationData
//	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
//		w.WriteHeader(http.StatusBadRequest)
//		return
//	}
//
//	if exists, err := helper.userExists(db, email); err != nil || exists {
//		w.WriteHeader(http.StatusConflict)
//		return
//	}
//
//	hashedPassword, _ := helper.hashPassword(password)
//	helper.createUser(db, data.Name, email, hashedPassword)
//
//	token := helper.createJWTToken(email)
//
//	w.WriteHeader(http.StatusOK)
//	w.Write([]byte(`{ "token": "` + token + `" }`))
//}
