package main

import (
	"log"
	"net/http"

	"github.com/gorilla/mux"
)

// TODO: Need to be replaced.
const key = "SecretKey"

func main() {
	router := mux.NewRouter()
	router.HandleFunc("/register", Register)
	router.HandleFunc("/signin", SignIn)
	router.HandleFunc("/signout", SignOut)

	log.Fatal(http.ListenAndServe(":3456", router))
}
