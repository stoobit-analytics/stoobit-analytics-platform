package main

import (
	"database/sql"
	"fmt"

	"github.com/google/uuid"
	_ "github.com/lib/pq"
)

func createUser(db *sql.DB, name string, email string, password string) (string, error) {
	id := uuid.New().String()
	query := "INSERT INTO users(id, name, email, password) VALUES($1, $2, $3, $4)"

	err := db.QueryRow(query, id, name, email, password).Err()
	if err != nil {
		return "", err
	}
	return id, nil
}

func getUserId(db *sql.DB, user string) (string, error) {
	query := "SELECT id FROM users WHERE email = $1"

	var id string
	err := db.QueryRow(query, user).Scan(&id)
	if err != nil {
		fmt.Println(err)
		return "", err
	}

	return id, nil
}

func userExists(db *sql.DB, email string) (bool, error) {
	var exists bool
	query := "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1)"

	err := db.QueryRow(query, email).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func getUserPassword(db *sql.DB, email string) (string, error) {
	var password string
	query := "SELECT password FROM users WHERE email = $1"

	err := db.QueryRow(query, email).Scan(&password)
	if err != nil {
		if err == sql.ErrNoRows {
			return "", nil
		}
		return "", err
	}

	return password, nil
}

func getUserName(db *sql.DB, email string) (string, error) {
	var name string
	query := "SELECT name FROM users WHERE email = $1"

	err := db.QueryRow(query, email).Scan(&name)
	if err != nil {
		if err == sql.ErrNoRows {
			return "", nil
		}
		return "", err
	}

	return name, nil
}

func deleteAccount(db *sql.DB, email string) bool {
	_, err := db.Exec("DELETE FROM USERS where email = $1", email)
	if err == nil {
		return true
	} else {
		return false
	}
}
