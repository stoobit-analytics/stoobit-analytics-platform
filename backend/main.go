package main

import (
	"fmt"
	"log"
	"net/http"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/gorilla/mux"
	"golang.org/x/crypto/bcrypt"
)

// Neeeds to be replaced
const key = "SecretKey"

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
		jwtToken := getJWTToken(user, hash)
		cookie := http.Cookie{
			Name:     "token",
			Value:    jwtToken,
			Expires:  time.Now().Add(60 * 1000 * 1000),
			HttpOnly: true,
		}
		http.SetCookie(w, &cookie)
		w.Write([]byte(jwtToken))
	}
}

type CustomClaims struct {
	Issuer    string `json:"iss"`
	Subject   string `json:"sub"`
	ExpiresAt int64  `json:"exp"`
	NotBefore int64  `json:"nbf"`
	IssuedAt  int64  `json:"iat"`
	Audience  string `json:"aud"`
	jwt.RegisteredClaims
}

func getJWTToken(user, hash string) string {
	t := jwt.NewWithClaims(
		jwt.SigningMethodHS256,
		CustomClaims{
			ExpiresAt: time.Now().Add(time.Hour).Unix(),
			IssuedAt:  time.Now().Unix(),
			Issuer:    "Stoobit-Analytics",
			Audience:  user,
		},
	)
	s, err := t.SignedString([]byte(key))
	if err != nil {
		log.Fatalf("Fehler beim Erstellen des Tokens: %v", err)
		fmt.Print(err)
	}
	return s
}

func isJWTTokenValid(token string) bool {
	parsedToken, err := jwt.Parse(token, func(token *jwt.Token) (interface{}, error) {

		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return []byte(key), nil
	})
	if err != nil {
		log.Println("Fehler beim Validieren des Tokens:", err)
		return false
	}
	if claims, ok := parsedToken.Claims.(jwt.MapClaims); ok && parsedToken.Valid {
		// Überprüfen, ob das Token abgelaufen ist
		if exp, ok := claims["exp"].(float64); ok {
			if time.Now().Unix() > int64(exp) {
				log.Println("Token ist abgelaufen")
				return false
			}
		} else {
			log.Println("Token enthält kein Ablaufdatum")
			return false
		}
		return true
	}
	return false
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
