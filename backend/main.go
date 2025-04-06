package main

import (
	"fmt"
	"github.com/gorilla/mux"
	"golang.org/x/crypto/bcrypt"
	"log"
	"net/http"
)

func main() {
	router := mux.NewRouter()
	router.HandleFunc("/register", register)
	router.HandleFunc("/login", login)
	router.HandleFunc("/logout", logout)
	log.Fatal(http.ListenAndServe(":3456", router))

}

func login(w http.ResponseWriter, r *http.Request) {
	user, password, _ := r.BasicAuth()
	fmt.Println("login")

	hash, _ := HashPassword(password)

	hashed := GetPasswordFromDB(user)
	fmt.Print(hashed)
	if !VerifyPassword(password, hash) {
		w.WriteHeader(401)
	} else {
		w.Write([]byte("logged in"))
	}
}

func GetPasswordFromDB(user string) string {
	return ""
}

func HashPassword(password string) (string, error) {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), 10)
	return string(bytes), err
}

func VerifyPassword(password, hash string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
	return err == nil
}

func logout(w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("logout"))
}

func register(w http.ResponseWriter, r *http.Request) {
	//curl -X POST http://localhost:3456/register -u "username:password"
	username, password, _ := r.BasicAuth()

	fmt.Println(username)
	fmt.Println(password)

	hashedPassword, _ := HashPassword(password)
	writePasswordToDB(hashedPassword)

	fmt.Print(hashedPassword)

	w.WriteHeader(200)
	w.Write([]byte("registered"))
}

func writePasswordToDB(password string) {

}
