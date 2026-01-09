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

	router := mux.NewRouter()
	// ROUTER
	//router := mux.NewRouter()
	//
	//// CLIENT: No Authentication Required
	//router.HandleFunc("/register", withCORS(register, database))
	//router.HandleFunc("/signin", withCORS(signIn, database))
	//router.HandleFunc("/signout", withCORS(signOut, database))
	//
	//// CLIENT: Authentication Required
	//router.HandleFunc("/verify-token", withAuthenticatedCORS(verifySignIn, database))
	//router.HandleFunc("/projects", withAuthenticatedCORS(projects, database))
	//router.HandleFunc("/userdata", withAuthenticatedCORS(userdata, database))
	//router.HandleFunc("/events/{projectid}/{index}", withAuthenticatedCORS(events, database))
	//router.HandleFunc("/createdashboard", withAuthenticatedCORS(createDashboardApi, database))
	//router.HandleFunc("/getdashboards/{projectid}", withAuthenticatedCORS(getDashboardsApi, database))
	//router.HandleFunc("/deletedashboard", withAuthenticatedCORS(deleteDashboardApi, database))
	//router.HandleFunc("/newproject", withAuthenticatedCORS(newProject, database))
	//router.HandleFunc("/deleteproject/{id}", withAuthenticatedCORS(removeProject, database))
	//router.HandleFunc("/profile", withAuthenticatedCORS(profile, database))
	//router.HandleFunc("/deleteprofile", withAuthenticatedCORS(deleteProfile, database))
	//router.HandleFunc("/project/data/{id}", withAuthenticatedCORS(projectData, database))
	//router.HandleFunc("/projects/{id}/setimage", withAuthenticatedCORS(setImage, database))
	//router.HandleFunc("/projects/{id}/getimage", withAuthenticatedCORS(getImage, database))
	//router.HandleFunc("/dashboards/{id}/widgets", withAuthenticatedCORS(loadWidgets, database))
	//router.HandleFunc("/{id}/newWidget", withAuthenticatedCORS(addWidget, database))
	//
	//router.HandleFunc("/metrics/keys/{id}", withAuthenticatedCORS(keys, database))
	//router.HandleFunc("/metrics/values/{id}/{key}", withAuthenticatedCORS(values, database))
	//
	router.HandleFunc("/widgets/data/map", withAuthenticatedCORS(mapWidget, database)) // TODO -> openapi.yaml
	router.HandleFunc("/widgets/data/piechart", withAuthenticatedCORS(piechartData, database))
	router.HandleFunc("/widgets/data/linechart", withAuthenticatedCORS(linechartData, database))
	router.HandleFunc("/widgets/data/number", withAuthenticatedCORS(numberData, database))
	router.HandleFunc("/widgets/data/barchart", withAuthenticatedCORS(barChartData, database))
	//
	////wish feature
	//router.HandleFunc("/newwish", withAuthenticatedCORS(newWish, database))
	//router.HandleFunc("/deletewish", withAuthenticatedCORS(deleteWish, database))
	//router.HandleFunc("/updatewish", withAuthenticatedCORS(updateWish, database))
	//router.HandleFunc("/allwishes/{projectid}", withAuthenticatedCORS(allWishes, database))
	//
	//router.HandleFunc("/widgets/maps/token", withAuthenticatedCORS(mapstoken, database))
	//
	//// SDK
	//router.HandleFunc("/track", withAppCORS(track, database))
	//
	//log.Fatal(http.ListenAndServe(":3456", router))

	server := controller.NewAPIController(database)

	fmt.Println("Register API")

	//api.HandlerFromMux(server, router)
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
