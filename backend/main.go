package main

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"

	_ "github.com/lib/pq"

	"github.com/gorilla/mux"
)

// "http://localhost:4173" or "https://analytics.stoobit.com"
const clientURL = "https://analytics.stoobit.com"
const key = "a81bc81b-dead-4e5d-abff-90865d1e13b1"

// DATABASE
// username: postgres
// password: xCL-sTo-4Lx

func main() {
	var database *sql.DB
	var err error

	localhostStr := "postgresql://postgres:xCL-sTo-4Lx@localhost/analytics?sslmode=disable"
	ipStr := "postgresql://postgres:xCL-sTo-4Lx@192.168.2.178/analytics?sslmode=disable"

	database, err = sql.Open("postgres", localhostStr)
	if err != nil {
		log.Println("Failed to open connection to localhost:", err)
	} else if err = database.Ping(); err == nil {
		fmt.Println("Successfully connected to PostgreSQL via localhost.")
	} else {
		log.Println("Ping to localhost failed:", err)
		database.Close()
		database, err = sql.Open("postgres", ipStr)
		if err != nil {
			log.Fatal("Failed to open connection to IP:", err)
		}
		if err = database.Ping(); err != nil {
			log.Fatal("Error pinging the database at IP:", err)
		}
		fmt.Println("Successfully connected to PostgreSQL via IP.")
	}
	defer database.Close()

	// ROUTER
	router := mux.NewRouter()

	// CLIENT: No Authentication Required
	router.HandleFunc("/register", withCORS(register, database))
	router.HandleFunc("/signin", withCORS(signIn, database))
	router.HandleFunc("/signout", withCORS(signOut, database))

	// CLIENT: Authentication Required
	router.HandleFunc("/verify-token", withAuthenticatedCORS(verifySignIn, database))
	router.HandleFunc("/projects", withAuthenticatedCORS(projects, database))
	router.HandleFunc("/events", withAuthenticatedCORS(events, database))

	// SDK
	router.HandleFunc("/track", withEventCORS(track, database))
	//fmt.Print(createDashboard(database, "47f36015-db1c-44f2-a231-9d93c32f3ec7", Dashboard{Name: "eins", Widgets: `{"widgets" : {"test1":"test1", "test2":"test2"}}`}))
	//fmt.Print(deleteDashboard(database, "e44560e4-f8f2-4bd3-94d4-8a17ef377b6d"))
	//fmt.Print(getDashboards(database, "47f36015-db1c-44f2-a231-9d93c32f3ec7"))
	log.Fatal(http.ListenAndServe(":3456", router))
}
