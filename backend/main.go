package main

import (
	"log"
	"net/http"

	"github.com/gorilla/mux"
)

// TODO: Need to be replaced.
const key = "SecretKey"

// "http://localhost:4173" or "https://analytics.stoobit.com/"
const clientURL = "http://localhost:4173"

// Database
// CREATE TABLE users (id text, name text, email text, password text);
// username: postgres
// password: xCL-sTo-4Lx
// database: analytics

func main() {
	router := mux.NewRouter()
	router.HandleFunc("/register", withCORS(register))
	router.HandleFunc("/signin", withCORS(signIn))
	router.HandleFunc("/signout", withCORS(signOut))

	log.Fatal(http.ListenAndServe(":3456", router))
}
