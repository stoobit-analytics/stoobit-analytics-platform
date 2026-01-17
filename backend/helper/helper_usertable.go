package helper

import (
	"database/sql"
	"fmt"

	"github.com/google/uuid"
	_ "github.com/lib/pq"
)

func CreateUser(db *sql.DB, name string, email string, password string) (string, error) {
	id := uuid.New().String()
	query := "INSERT INTO users(id, name, email, password) VALUES($1, $2, $3, $4)"

	err := db.QueryRow(query, id, name, email, password).Err()
	if err != nil {
		return "", err
	}
	return id, nil
}

func GetUserId(db *sql.DB, user string) (string, error) {
	query := "SELECT id FROM users WHERE email = $1"

	var id string
	err := db.QueryRow(query, user).Scan(&id)
	if err != nil {
		fmt.Println("Error in GetUserId")
		return "", err
	}

	return id, nil
}

func GetUserAmount(db *sql.DB) (int, error) {
	query := "SELECT COUNT(*) FROM users"

	var count int
	err := db.QueryRow(query).Scan(&count)
	if err != nil {
		fmt.Println("Error in GetUserAmount")
		return 0, err
	}

	return count, nil
}

func UserExists(db *sql.DB, email string) (bool, error) {
	var exists bool
	query := "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1)"

	err := db.QueryRow(query, email).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func GetUserPassword(db *sql.DB, email string) (string, error) {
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

func GetUserName(db *sql.DB, email string) (string, error) {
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

func DeleteAccount(db *sql.DB, email string) bool {
	_, err := db.Exec("DELETE FROM USERS where email = $1", email)
	if err == nil {
		return true
	} else {
		return false
	}
}
