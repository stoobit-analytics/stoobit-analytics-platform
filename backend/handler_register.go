package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

type RegistrationData struct {
	Name string `json:"name"`
}

func register(w http.ResponseWriter, r *http.Request) {
	//curl -X POST http://localhost:3456/register -u "username:password"
	w.Header().Set("Access-Control-Allow-Origin", clientURL)
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")

	email, password, _ := r.BasicAuth()

	var data RegistrationData
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}

	fmt.Println(email)
	fmt.Println(password)
	fmt.Println(data.Name)

	//hashedPassword, _ := hashPassword(password)
	// writePasswordToDB(hashedPassword)

	// fmt.Print(hashedPassword)

	w.WriteHeader(200)
	w.Write([]byte(`{ "result": "success" }`))
}
