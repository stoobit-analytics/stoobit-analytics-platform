package main

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"

	_ "github.com/lib/pq"

	"github.com/gorilla/mux"
)

// "http://localhost:4173" or "https://analytics.stoobit.com/"
const clientURL = "http://localhost:4173"
const key = "a81bc81b-dead-4e5d-abff-90865d1e13b1"

// DATABASE
// database: analytics
// username: postgres
// password: xCL-sTo-4Lx

// TABLE users (id text, name text, email text, password text)

func main() {
	// DATABASE
	connStr := "postgresql://postgres:xCL-sTo-4Lx@localhost/analytics?sslmode=disable"
	database, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal(err)
	}
	defer database.Close()

	err = database.Ping()
	if err != nil {
		log.Fatal("Error pinging the database: ", err)
	}
	fmt.Println("Successfully connected to PostgreSQL.")

	// ROUTER
	router := mux.NewRouter()

	// No Authentication Required
	router.HandleFunc("/register", withCORS(register, database))
	router.HandleFunc("/signin", withCORS(signIn, database))
	router.HandleFunc("/signout", withCORS(signOut, database))

	// Authentication Required
	router.HandleFunc("/verify-token", withAuthenticatedCORS(verifySignIn, database))
	router.HandleFunc("/profile", withAuthenticatedCORS(profile, database))
	router.HandleFunc("/deleteprofile", withAuthenticatedCORS(deleteProfile, database))

	log.Fatal(http.ListenAndServe(":3456", router))
}
