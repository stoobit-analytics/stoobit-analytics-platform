package main

import (
	"database/sql"
	"fmt"

	"github.com/google/uuid"
)

func createEvent(db *sql.DB, projectID uuid.UUID, event Event) error {
	id := uuid.New()
	query := "INSERT INTO events(id, name, project_id, defaultprops, customprops, time) VALUES($1, $2, $3, $4, $5, $6)"

	defaultProps, err := convertJSONB(event.DefaultProps)
	if err != nil {
		fmt.Println(err)
		return err
	}

	customProps, err := convertJSONB(event.CustomProps)
	if err != nil {
		fmt.Println(err)
		return err
	}

	if _, err := db.Exec(
		query, id, event.Name, projectID,
		defaultProps, customProps, event.Time,
	); err != nil {
		return err
	}

	return nil
}
