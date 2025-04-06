package main

import (
	"log"
	"net/http"

	"github.com/gorilla/mux"
)

func main() {
	// test 2
	router := mux.NewRouter()
	log.Fatal(http.ListenAndServe(":3456", router))
}
