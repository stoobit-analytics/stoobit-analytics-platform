package main

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"
	"time"

	_ "github.com/lib/pq"

	"github.com/gorilla/mux"
)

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

	// Configure database connection pool for better performance
	database.SetMaxOpenConns(25)                 // Maximum number of open connections
	database.SetMaxIdleConns(5)                  // Maximum number of idle connections
	database.SetConnMaxLifetime(5 * time.Minute) // Maximum lifetime of a connection

	// ROUTER
	router := mux.NewRouter()

	// CLIENT: No Authentication Required
	router.HandleFunc("/register", withCORS(register, database))
	router.HandleFunc("/signin", withCORS(signIn, database))
	router.HandleFunc("/signout", withCORS(signOut, database))

	// CLIENT: Authentication Required
	router.HandleFunc("/verify-token", withAuthenticatedCORS(verifySignIn, database))
	router.HandleFunc("/projects", withAuthenticatedCORS(projects, database))
	router.HandleFunc("/userdata", withAuthenticatedCORS(userdata, database))
	router.HandleFunc("/events/{projectid}/{index}", withAuthenticatedCORS(events, database))
	router.HandleFunc("/createdashboard", withAuthenticatedCORS(createDashboardApi, database))
	router.HandleFunc("/getdashboards/{projectid}", withAuthenticatedCORS(getDashboardsApi, database))
	router.HandleFunc("/deletedashboard", withAuthenticatedCORS(deleteDashboardApi, database))
	router.HandleFunc("/newproject", withAuthenticatedCORS(newProject, database))
	router.HandleFunc("/deleteproject/{id}", withAuthenticatedCORS(removeProject, database))
	router.HandleFunc("/profile", withAuthenticatedCORS(profile, database))
	router.HandleFunc("/deleteprofile", withAuthenticatedCORS(deleteProfile, database))
	router.HandleFunc("/project/data/{id}", withAuthenticatedCORS(projectData, database))
	router.HandleFunc("/projects/{id}/setimage", withAuthenticatedCORS(setImage, database))
	router.HandleFunc("/projects/{id}/getimage", withAuthenticatedCORS(getImage, database))
	router.HandleFunc("/dashboards/{id}/widgets", withAuthenticatedCORS(loadWidgets, database))
	router.HandleFunc("/{id}/newWidget", withAuthenticatedCORS(addWidget, database))

	router.HandleFunc("/metrics/keys/{id}", withAuthenticatedCORS(keys, database))
	router.HandleFunc("/metrics/values/{id}/{key}", withAuthenticatedCORS(values, database))

	router.HandleFunc("/widgets/data/map", withAuthenticatedCORS(mapWidget, database))
	router.HandleFunc("/widgets/data/piechart", withAuthenticatedCORS(piechartData, database))
	router.HandleFunc("/widgets/data/linechart", withAuthenticatedCORS(linechartData, database))
	router.HandleFunc("/widgets/data/number", withAuthenticatedCORS(numberData, database))
	router.HandleFunc("/widgets/data/barchart", withAuthenticatedCORS(barChartData, database))

	//wish feature
	router.HandleFunc("/newwish", withAuthenticatedCORS(newWish, database))
	router.HandleFunc("/deletewish", withAuthenticatedCORS(deleteWish, database))
	router.HandleFunc("/updatewish", withAuthenticatedCORS(updateWish, database))
	router.HandleFunc("/allwishes/{projectid}", withAuthenticatedCORS(allWishes, database))

	router.HandleFunc("/widgets/maps/token", withAuthenticatedCORS(mapstoken, database))

	// SDK
	router.HandleFunc("/track", withAppCORS(track, database))

	log.Fatal(http.ListenAndServe(":3456", router))
}
