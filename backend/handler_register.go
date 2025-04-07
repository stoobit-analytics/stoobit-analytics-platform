package main

import (
	"fmt"
	"net/http"
)

func Register(w http.ResponseWriter, r *http.Request) {
	//curl -X POST http://localhost:3456/register -u "username:password"
	username, password, _ := r.BasicAuth()

	fmt.Println(username)
	fmt.Println(password)

	hashedPassword, _ := HashPassword(password)
	// writePasswordToDB(hashedPassword)

	fmt.Print(hashedPassword)

	w.WriteHeader(200)
	w.Write([]byte("registered"))
}
