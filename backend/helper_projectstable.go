package main

import (
	"database/sql"
	"fmt"

	"github.com/google/uuid"
)

type Project struct {
	userid string
	name   string
	apikey string
}

func createProject(db *sql.DB, name string, userid string) (string, string, error) {
	query := "INSERT INTO projects(id, name, apikey) VALUES($1, $2, $3)"

	apikey := uuid.New().String()
	err := db.QueryRow(query, userid, name, apikey).Err()
	if err != nil {
		return "", "", err
	}
	return userid, apikey, nil
}

func deleteProject(db *sql.DB, id string) (bool, error) {
	query := "DELETE FROM PROJECTS WHERE id = $1"
	err := db.QueryRow(query, id).Err()
	if err != nil {
		return false, err
	}
	return true, nil
}

func getProjects(db *sql.DB, useremail string) ([]Project, error) {
	query := "Select id, name, apikey from projects where id = (Select id from users where email = $1)"

	rows, err := db.Query(query, useremail)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	// An album slice to hold data from returned rows.
	var projects []Project
	if !rows.Next() {
		return nil, fmt.Errorf("no projects found for user with email %s", useremail)
	}

	// Loop through rows, using Scan to assign column data to struct fields.
	for rows.Next() {
		var project Project
		if err := rows.Scan(&project.userid, &project.name, &project.apikey); err != nil {
			return projects, err
		}
		fmt.Print(project)
		projects = append(projects, project)
	}
	if err = rows.Err(); err != nil {
		return projects, err
	}
	return projects, nil
}
