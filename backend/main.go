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
const clientURL = "http://localhost:4173"
const key = "a81bc81b-dead-4e5d-abff-90865d1e13b1"

// DATABASE
// username: postgres
// password: xCL-sTo-4Lx

// TABLE users (id text, name text, email text, password text)
// create table projects (id TEXT references users(id), apikey TEXT primary key not null, name TEXT)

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
	deleteProject(database, "dcac0833-86a6-4702-808b-c41d01e872a5")

	// ROUTER
	router := mux.NewRouter()

	// No Authentication Required
	router.HandleFunc("/register", withCORS(register, database))
	router.HandleFunc("/signin", withCORS(signIn, database))
	router.HandleFunc("/signout", withCORS(signOut, database))

	// Authentication Required
	router.HandleFunc("/verify-token", withAuthenticatedCORS(verifySignIn, database))
	router.HandleFunc("/projects", withAuthenticatedCORS(projects, database))
	// for i := 0; i < 10; i++ {
	// 	fmt.Println(createProject(database, "test", "668f6e4d-660f-4087-b869-3f04f16ea547"))
	// }
	fmt.Print(getProjects(database, "test@t"))
	log.Fatal(http.ListenAndServe(":3456", router))
}
