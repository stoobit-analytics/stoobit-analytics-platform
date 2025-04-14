package main

import (
	"database/sql"

	"github.com/google/uuid"
)

func createProject(db *sql.DB, name string) (string, string, error) {
	id := uuid.New().String()
	query := "INSERT INTO projects(id, name, apikey) VALUES($1, $2, $3)"

	apikey := uuid.New().String()
	err := db.QueryRow(query, id, name, apikey).Err()
	if err != nil {
		return "", "", err
	}
	return id, apikey, nil
}

func deleteProject(db *sql.DB, id string) (bool, error) {
	query := "DELETE FROM PROJECTS WHERE id = $1"
	err := db.QueryRow(query, id).Err()
	if err != nil {
		return false, err
	}
	return true, nil
}
