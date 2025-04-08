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

// Database
// CREATE TABLE users (id text, name text, email text, password text);
// username: postgres
// password: xCL-sTo-4Lx
// database: analytics

func main() {
	// Connect to Database
	connStr := "postgresql://postgres:xCL-sTo-4Lx@192.168.2.178/analytics?sslmode=disable"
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

	// Create Router
	router := mux.NewRouter()
	router.HandleFunc("/register", withCORS(register))
	router.HandleFunc("/signin", withCORS(signIn))
	router.HandleFunc("/signout", withCORS(signOut))

	log.Fatal(http.ListenAndServe(":3456", router))
}
