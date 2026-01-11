package helper

import (
	"crypto/rand"
	"encoding/hex"
	"log"
)

func GenerateAPIKey() string {
	bytes := make([]byte, 16)
	if _, err := rand.Read(bytes); err != nil {
		log.Fatal(err)
	}
	return hex.EncodeToString(bytes)
}
