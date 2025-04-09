package main

import (
	"database/sql"

	"github.com/google/uuid"
	_ "github.com/lib/pq"
)

func createUser(db *sql.DB, name string, email string, password string) (string, error) {
	id := uuid.New().String()

	err := db.QueryRow("INSERT INTO users(id, name, email, password) VALUES($1, $2, $3, $4)", id, name, email, password).Err()
	if err != nil {
		return "", err
	}
	return id, nil
}
