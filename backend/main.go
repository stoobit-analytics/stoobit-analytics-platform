package main

import (
	"log"
	"net/http"

	"github.com/gorilla/mux"
)

func main() {
	// Hello, World!
	router := mux.NewRouter()
	log.Fatal(http.ListenAndServe(":3456", router))
}
