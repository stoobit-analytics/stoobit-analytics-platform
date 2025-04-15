package main

import (
	"database/sql"
	"fmt"

	"time"

	"github.com/google/uuid"
	"github.com/lib/pq"
)

type Project struct {
	id         string
	user       string
	image      string
	platforms  []string
	created_at time.Time
	name       string
	apikey     string
}

func createProject(db *sql.DB, name string, userid string, image string, platforms []string) (string, error) {
	query := "INSERT INTO projects(id, user_id, name, image, platforms, apikey) VALUES($1, $2, $3, $4, $5, $6)"

	id := uuid.New().String()
	apikey := uuid.New().String()
	_, err := db.Exec(query, id, userid, name, image, pq.Array(platforms), apikey)
	if err != nil {
		return "", err
	}
	return apikey, nil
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
	query := "Select id, user_id, name, image, platforms, apikey, created_at from projects where user_id = (Select id from users where email = $1)"

	rows, err := db.Query(query, useremail)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var projects []Project
	if !rows.Next() {
		return nil, fmt.Errorf("no projects found for user with email %s", useremail)
	}

	for rows.Next() {
		var project Project
		if err := rows.Scan(&project.id, &project.user, &project.name, &project.image, pq.Array(&project.platforms), &project.apikey, &project.created_at); err != nil {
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
