package helper

import (
	"database/sql"
	"time"

	"github.com/google/uuid"
	"github.com/lib/pq"
)

type Project struct {
	Id         string    `json:"id"`
	User       string    `json:"user"`
	Image      string    `json:"image"`
	Platforms  []string  `json:"platforms"`
	Created_at time.Time `json:"created_at"`
	Name       string    `json:"name"`
	Apikey     string    `json:"apikey"`
}

func CreateProject(db *sql.DB, name string, userid string, image string, platforms []string) (string, error) {
	query := "INSERT INTO projects(id, user_id, name, image, platforms, apikey) VALUES($1, $2, $3, $4, $5, $6)"

	id := uuid.New().String()
	apikey := GenerateAPIKey()

	_, err := db.Exec(query, id, userid, name, image, pq.Array(platforms), apikey)
	if err != nil {
		return "", err
	}
	return id, nil
}

func DeleteProject(db *sql.DB, id string) (bool, string, error) {
	var image string

	selectQuery := "SELECT image FROM projects WHERE id = $1"
	err := db.QueryRow(selectQuery, id).Scan(&image)
	if err != nil {
		return false, "", err
	}

	query := "DELETE FROM PROJECTS WHERE id = $1"
	err = db.QueryRow(query, id).Err()
	if err != nil {
		return false, "", err
	}

	return true, image, nil
}

func GetProjects(db *sql.DB, useremail string) ([]Project, error) {
	query := "Select id, user_id, name, image, platforms, apikey, created_at from projects where user_id = (Select id from users where email = $1)"

	rows, err := db.Query(query, useremail)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var projects []Project

	for rows.Next() {
		var project Project
		if err := rows.Scan(&project.Id, &project.User, &project.Name, &project.Image, pq.Array(&project.Platforms), &project.Apikey, &project.Created_at); err != nil {
			return projects, err
		}
		projects = append(projects, project)
	}
	if err = rows.Err(); err != nil {
		return projects, err
	}
	return projects, nil
}

func GetProjectID(fromKey string, db *sql.DB) (uuid.UUID, error) {
	query := "SELECT id FROM projects WHERE apikey = $1"

	var id uuid.UUID
	err := db.QueryRow(query, fromKey).Scan(&id)
	if err != nil {
		return uuid.Nil, err
	}

	return id, nil
}

func ValidProjectId(db *sql.DB, project_id string, user string) (bool, error) {
	var exists bool
	query := "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1 and $2 in (select id from projects where user_id = (select id from users where email = $1)))"

	err := db.QueryRow(query, user, project_id).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func UserHasProjectAccess(db *sql.DB, projectId string, userEmail string) (bool, error) {
	var exists bool

	query := `
		SELECT EXISTS (
			SELECT 1
			FROM projects p
			JOIN users u ON p.user_id = u.id
			WHERE u.email = $1
			  AND p.id = $2
		)
	`

	err := db.QueryRow(query, userEmail, projectId).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func GetProject(db *sql.DB, projectId string) (Project, error) {
	query := `
		SELECT id, user_id, name, image, platforms, apikey, created_at
		FROM projects
		WHERE id = $1
	`

	var project Project

	err := db.QueryRow(query, projectId).Scan(
		&project.Id,
		&project.User,
		&project.Name,
		&project.Image,
		pq.Array(&project.Platforms),
		&project.Apikey,
		&project.Created_at,
	)
	if err != nil {
		return Project{}, err
	}

	return project, nil
}
