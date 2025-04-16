package main

import (
	"database/sql"
	"encoding/json"
	"fmt"

	"github.com/google/uuid"
)

type Dashboard struct {
	Name    string          `json:"name"`
	Widgets json.RawMessage `json:"widgets"`
	Id      string          `json:"id"`
}

func createDashboard(db *sql.DB, project_id string, dashboard Dashboard) error {

	query := "INSERT INTO events(id, project_id, name, widgets) VALUES($1, $2, $3, $4)"

	id := uuid.New().String()

	widgets, err := convertJSONB(dashboard.Widgets)
	if err != nil {
		fmt.Println(err)
		return err
	}

	if _, err := db.Exec(
		query, id, project_id, dashboard.Name, widgets,
	); err != nil {
		return err
	}
	return nil
}
