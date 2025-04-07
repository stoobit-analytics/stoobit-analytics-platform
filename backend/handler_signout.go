package main

import "net/http"

func signOut(w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("logout"))
}
