package helper

import (
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/google/uuid"
	"github.com/gorilla/mux"
	"github.com/lib/pq"
	"github.com/stoobit-analytics-backend/types"
)

func GetEvents(db *sql.DB, r *http.Request, user string) ([]types.Event, error) {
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

	AND time between $5 and $6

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

	var events []types.Event

	for rows.Next() {
		var event types.Event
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

func GetFilteredEvents(widget types.Widget, db *sql.DB, w http.ResponseWriter, user string, r *http.Request) ([]types.Event, error) {
	vars := mux.Vars(r)
	projectID := vars["projectid"]
	idx := vars["index"]

	if idx == "" {
		return nil, fmt.Errorf("index is missing")
	}

	offset, err := strconv.Atoi(idx)
	if err != nil {
		return nil, fmt.Errorf("invalid index: %v", err)
	}

	// Query prefix & suffix setup
	queryPrefix := "SELECT id, name, time, defaultProps, customProps"
	querySuffix := "ORDER BY time DESC LIMIT $3 OFFSET $4"

	if widget.UniqueUsers {
		queryPrefix = "SELECT DISTINCT ON (defaultProps ->> 'user_id') id, name, time, defaultProps, customProps"
		querySuffix = "ORDER BY (defaultProps ->> 'user_id'), time DESC LIMIT $3 OFFSET $4"
	}

	// Base query
	queryBuilder := strings.Builder{}
	queryBuilder.WriteString(fmt.Sprintf(`
		%s
		FROM events
		WHERE project_id = $1
	`, queryPrefix))

	args := []any{projectID, user, offset + 10, offset}
	argIndex := 5

	// Optional time filtering
	if widget.StartTime != "" && widget.EndTime != "" {
		queryBuilder.WriteString(fmt.Sprintf(" AND time BETWEEN $%d AND $%d", argIndex, argIndex+1))
		args = append(args, widget.StartTime, widget.EndTime)
		argIndex += 2
	}

	// Access restriction
	queryBuilder.WriteString(`
		AND $1 IN (
			SELECT id FROM projects
			WHERE user_id = (
				SELECT id FROM users WHERE email = $2
			)
		)
	`)

	// Filters
	for _, filter := range widget.Filters {
		switch {
		case filter.Key == "name":
			queryBuilder.WriteString(fmt.Sprintf(" AND name = ANY($%d)", argIndex))
			args = append(args, pq.Array(filter.Values))
			argIndex++

		case strings.HasPrefix(filter.Key, "default"):
			key := strings.TrimPrefix(filter.Key, "default")
			queryBuilder.WriteString(fmt.Sprintf(" AND defaultProps ->> $%d = ANY($%d)", argIndex, argIndex+1))
			args = append(args, key, pq.Array(filter.Values))
			argIndex += 2

		case strings.HasPrefix(filter.Key, "custom"):
			key := strings.TrimPrefix(filter.Key, "custom")
			queryBuilder.WriteString(fmt.Sprintf(" AND customProps ->> $%d = ANY($%d)", argIndex, argIndex+1))
			args = append(args, key, pq.Array(filter.Values))
			argIndex += 2
		}
	}

	// Finalize query
	queryBuilder.WriteString("\n" + querySuffix)
	query := queryBuilder.String()

	// Debug print (optional)
	fmt.Println("Query:", query)
	fmt.Println("Args:", args)

	// Execute query
	rows, err := db.Query(query, args...)
	if err != nil {
		return nil, fmt.Errorf("query failed: %w", err)
	}
	defer rows.Close()

	// Parse results
	var events []types.Event
	for rows.Next() {
		var e types.Event
		if err := rows.Scan(&e.ID, &e.Name, &e.Time, &e.DefaultProps, &e.CustomProps); err != nil {
			return nil, fmt.Errorf("failed to scan row: %w", err)
		}
		events = append(events, e)
	}

	return events, nil
}

func CreateEvent(db *sql.DB, projectID uuid.UUID, event types.Event, ipData map[string]any) error {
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
