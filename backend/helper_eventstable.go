package main

import (
	"database/sql"

	"github.com/google/uuid"
)

func createEvent(db *sql.DB, projectID string, event Event) error {
	id := uuid.New().String()
	query := "INSERT INTO events(id, name, project_id, defaultprops, customprops, time) VALUES($1, $2, $3, $4, $5, $6)"

	_, err := db.Exec(
		query,
		id,
		event.Name,
		projectID,
		event.DefaultProps,
		event.CustomProps,
		event.Time,
	)
	if err != nil {
		return err
	}

	return nil
}
