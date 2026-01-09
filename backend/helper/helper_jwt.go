package helper

import (
	"fmt"
	"log"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type CustomClaims struct {
	Issuer    string `json:"iss"`
	Subject   string `json:"sub"`
	ExpiresAt int64  `json:"exp"`
	NotBefore int64  `json:"nbf"`
	IssuedAt  int64  `json:"iat"`
	Audience  string `json:"aud"`
	jwt.RegisteredClaims
}

func CreateJWTToken(user string) string {
	t := jwt.NewWithClaims(
		jwt.SigningMethodHS256,
		CustomClaims{
			ExpiresAt: time.Now().Add(time.Hour).Unix(),
			IssuedAt:  time.Now().Unix(),
			Issuer:    "stoobit-analytics",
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

func IsJWTTokenValid(token string) bool {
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

func GetUserFromJWT(token string) string {
	parsedToken, _ := jwt.Parse(token, func(token *jwt.Token) (interface{}, error) {

		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return []byte(key), nil
	})
	if claims, ok := parsedToken.Claims.(jwt.MapClaims); ok && parsedToken.Valid {
		// Überprüfen, ob das Token abgelaufen ist
		return claims["aud"].(string)
	}
	return ""
}
