package main

import (
	"database/sql"

	"github.com/google/uuid"
)

type Dashboard struct {
	Name      string `json:"name"`
	Widgets   string `json:"widgets"`
	Id        string `json:"id"`
	ProjectId string `json:"project_id"`
}

func createDashboard(db *sql.DB, project_id string, dashboard Dashboard) error {

	query := "INSERT INTO dashboards(id, project_id, name, widgets) VALUES($1, $2, $3, $4)"
	id := uuid.New().String()
	if _, err := db.Exec(
		query, id, project_id, dashboard.Name, dashboard.Widgets,
	); err != nil {
		return err
	}
	return nil
}

func deleteDashboard(db *sql.DB, id string) (bool, error) {
	query := "DELETE FROM dashboards WHERE id = $1"
	err := db.QueryRow(query, id).Err()
	if err != nil {
		return false, err
	}
	return true, nil
}

func getDashboards(db *sql.DB, projectid string) ([]Dashboard, error) {
	query := "Select id, name, project_id, widgets from dashboards where project_id = $1"
	rows, err := db.Query(query, projectid)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var dashboards []Dashboard

	for rows.Next() {
		var dashboard Dashboard
		if err := rows.Scan(&dashboard.Id, &dashboard.Name, &dashboard.ProjectId, &dashboard.Widgets); err != nil {
			return dashboards, err
		}
		dashboards = append(dashboards, dashboard)
	}
	if err = rows.Err(); err != nil {
		return dashboards, err
	}
	return dashboards, nil
}
