package helper

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"sort"

	"github.com/google/uuid"
	"github.com/stoobit-analytics-backend/types"
)

func CreateDashboard(db *sql.DB, dashboard types.Dashboard) (string, error) {
	query := "INSERT INTO dashboards(id, project_id, name, widgets) VALUES($1, $2, $3, $4)"

	id := uuid.New().String()
	fmt.Print(dashboard)

	if _, err := db.Exec(
		query, id, dashboard.ProjectId, dashboard.Name, "[]",
	); err != nil {
		fmt.Println(err)
		return "", err
	}
	return id, nil
}

func DeleteDashboard(db *sql.DB, id string) (bool, error) {
	query := "DELETE FROM dashboards WHERE id = $1"
	err := db.QueryRow(query, id).Err()
	if err != nil {
		return false, err
	}
	return true, nil
}

func ValidDashboardId(db *sql.DB, dashboard_id string, user string) (bool, error) {
	var exists bool
	query := "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1 and $2 in (select id from dashboards where project_id in (select id from projects where user_id = (select id from users where email = $1))))"

	err := db.QueryRow(query, user, dashboard_id).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func GetDashboard(db *sql.DB, dashboardid string, user string) (types.Dashboard, error) {
	query := `
	SELECT id, name, project_id, widgets
	FROM dashboards
	WHERE id = $1
  	AND project_id IN
    (SELECT id
     FROM projects
     WHERE user_id =
         (SELECT id
          FROM users
          WHERE email = $2
		)
	)
	`
	var dashboard types.Dashboard
	var j json.RawMessage

	err := db.QueryRow(query, dashboardid, user).Scan(&dashboard.Id, &dashboard.Name, &dashboard.ProjectId, &j)
	err2 := json.Unmarshal(j, &dashboard.Widgets)
	if err != nil && err2 != nil {
		return dashboard, err
	}

	return dashboard, nil
}

func GetDashboards(db *sql.DB, projectid string, user string) ([]types.Dashboard, error) {
	query := `
	SELECT id, name, project_id
	FROM dashboards
	WHERE project_id = $1
  	AND $2 IN
    (SELECT id
     FROM projects
     WHERE user_id =
         (SELECT id
          FROM users
          WHERE email = $3
		)
	)
	`
	rows, err := db.Query(query, projectid, projectid, user)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var dashboards []types.Dashboard

	for rows.Next() {
		var dashboard types.Dashboard
		if err := rows.Scan(&dashboard.Id, &dashboard.Name, &dashboard.ProjectId); err != nil {
			fmt.Println(err)
			return dashboards, err
		}

		dashboards = append(dashboards, dashboard)
	}
	if err = rows.Err(); err != nil {
		return dashboards, err
	}

	sort.Slice(dashboards, func(i, j int) bool {
		return dashboards[i].Name < dashboards[j].Name
	})

	return dashboards, nil
}
