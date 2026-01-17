package main

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"

	"github.com/gorilla/mux"
	_ "github.com/lib/pq"
	"github.com/stoobit-analytics-backend/controller"
	api "github.com/stoobit-analytics-backend/generated"
)

// DATABASE
// username: postgres
// password: xCL-sTo-4Lx

func main() {
	var database *sql.DB
	var err error

	//localhostStr := "postgresql://postgres:xCL-sTo-4Lx@postgres:5432/analytics?sslmode=disable"
	//ipStr := "postgresql://postgres:xCL-sTo-4Lx@stoobit-postgres:5432/analytics?sslmode=disable"

	localhostStr := "postgresql://postgres:xCL-sTo-4Lx@localhost/analytics?sslmode=disable"
	ipStr := "postgresql://postgres:xCL-sTo-4Lx@postgres:5432/analytics?sslmode=disable"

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

	router := mux.NewRouter()

	router.HandleFunc("/widgets/data/map", withAuthenticatedCORS(mapWidget, database)) // TODO -> openapi.yaml

	server := controller.NewAPIController(database)

	fmt.Println("Register API")

	api.HandlerWithOptions(server, api.GorillaServerOptions{
		BaseRouter: router,
		Middlewares: []api.MiddlewareFunc{
			AuthMiddleware,
		},
	})

	log.Fatal(http.ListenAndServe(":3456", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {

		// CORS
		w.Header().Set("Access-Control-Allow-Origin", clientURL)
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		w.Header().Set("Access-Control-Allow-Credentials", "true")

		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		router.ServeHTTP(w, r)
	})))
}
