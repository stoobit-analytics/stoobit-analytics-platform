package main

import (
	"log"
	"os"
	"strings"

	"github.com/joho/godotenv"
)

var clientURL, dbUser, dbPassword, dbName string

func initializeEnvironment() {

	mode := os.Getenv("MODE")
	mode = strings.ToLower(mode)
	if mode == "" {
		mode = "development"
	}

	envFile := ".env." + mode
	if err := godotenv.Load(envFile); err != nil {
		log.Printf("No %s file found, using OS environment", envFile)
	}

	clientURL = os.Getenv("CLIENT_URL")
	dbUser = os.Getenv("DB_USER")
	dbPassword = os.Getenv("DB_PASSWORD")
	dbName = os.Getenv("DB_NAME")
}
