package main

import "net/http"

func SignOut(w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("logout"))
}
