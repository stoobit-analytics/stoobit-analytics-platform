package main

import (
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"

	"github.com/google/uuid"
	"github.com/gorilla/mux"
)

func getEvents(db *sql.DB, r *http.Request, user string) ([]Event, error) {
	vars := mux.Vars(r)
	projectid := vars["projectid"]
	idx := vars["index"]
	index, err := strconv.Atoi(idx)
	if idx == "" || err != nil {
		return nil, err
	}

	query := `
	SELECT id, name, defaultprops, customprops, time
	FROM events
	WHERE project_id = $1
  	AND $1 IN
    (SELECT id
     FROM projects
     WHERE user_id =
         (SELECT id
          FROM users
          WHERE email = $2
		)
	)
	ORDER BY time DESC
	limit $3 offset $4
	`
	rows, err := db.Query(query, projectid, user, index+10, index)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var events []Event

	for rows.Next() {
		var event Event
		if err := rows.Scan(
			&event.ID,
			&event.Name,
			&event.DefaultProps,
			&event.CustomProps,
			&event.Time,
		); err != nil {
			return events, err
		}

		events = append(events, event)
	}

	if err = rows.Err(); err != nil {
		return events, err
	}

	return events, nil
}

func createEvent(db *sql.DB, projectID uuid.UUID, event Event, ipData map[string]any) error {
	id := uuid.New()
	query := "INSERT INTO events(id, name, project_id, defaultprops, customprops, time) VALUES($1, $2, $3, $4, $5, $6)"

	// Default Properties
	defaultProps, err := convertJSONB(event.DefaultProps)
	if err != nil {
		return err
	}

	defaultProps, _ = addValuesToJSON(defaultProps, ipData)

	// Custom Properties
	customProps, err := convertJSONB(event.CustomProps)
	if err != nil {
		return err
	}

	// Add to Database
	if _, err := db.Exec(
		query, id, event.Name, projectID,
		defaultProps, customProps, event.Time,
	); err != nil {
		return err
	}

	return nil
}

func convertJSONB(input json.RawMessage) (json.RawMessage, error) {
	var base64Str string
	if err := json.Unmarshal(input, &base64Str); err != nil {
		return input, nil
	}

	base64Str = strings.TrimSpace(base64Str)
	if len(base64Str)%4 != 0 {
		base64Str += strings.Repeat("=", 4-len(base64Str)%4)
	}

	decoded, err := base64.StdEncoding.DecodeString(base64Str)
	if err != nil {
		return input, nil
	}

	var js json.RawMessage
	if err := json.Unmarshal(decoded, &js); err != nil {
		return nil, errors.New("decoded base64 but result is not valid JSON")
	}

	return decoded, nil
}

func addValuesToJSON(decodedJSON json.RawMessage, keyValues map[string]any) (json.RawMessage, error) {
	var jsonObj map[string]any

	if err := json.Unmarshal(decodedJSON, &jsonObj); err != nil {
		return nil, errors.New("decoded JSON is not a valid object")
	}

	for key, value := range keyValues {
		jsonObj[key] = value
	}

	updatedJSON, err := json.Marshal(jsonObj)
	if err != nil {
		return nil, err
	}

	return updatedJSON, nil
}
