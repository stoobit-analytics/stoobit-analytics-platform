package main

import (
	"database/sql"
	"sort"

	"github.com/google/uuid"
)

type Dashboard struct {
	Name      string `json:"name"`
	Widgets   string `json:"widgets"`
	Id        string `json:"id"`
	ProjectId string `json:"project_id"`
}

//fmt.Print(createDashboard(database, "47f36015-db1c-44f2-a231-9d93c32f3ec7", Dashboard{Name: "eins", Widgets: `{"widgets" : {"test1":"test1", "test2":"test2"}}`}))
//fmt.Print(deleteDashboard(database, "e44560e4-f8f2-4bd3-94d4-8a17ef377b6d"))
//fmt.Print(getDashboards(database, "47f36015-db1c-44f2-a231-9d93c32f3ec7"))

func createDashboard(db *sql.DB, dashboard Dashboard) (string, error) {
	query := "INSERT INTO dashboards(id, project_id, name, widgets) VALUES($1, $2, $3, $4)"
	id := uuid.New().String()
	if _, err := db.Exec(
		query, id, dashboard.ProjectId, dashboard.Name, "{}",
	); err != nil {
		return "", err
	}
	return id, nil
}

func deleteDashboard(db *sql.DB, id string) (bool, error) {
	query := "DELETE FROM dashboards WHERE id = $1"
	err := db.QueryRow(query, id).Err()
	if err != nil {
		return false, err
	}
	return true, nil
}

func validDashboardId(db *sql.DB, dashboard_id string, user string) (bool, error) {
	var exists bool
	query := "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1 and $2 in (select id from dashboards where project_id in (select id from projects where user_id = (select id from users where email = $1))))"

	err := db.QueryRow(query, user, dashboard_id).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func getDashboards(db *sql.DB, projectid string, user string) ([]Dashboard, error) {
	query := `
	SELECT id, name, project_id, widgets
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

	sort.Slice(dashboards, func(i, j int) bool {
		return dashboards[i].Name < dashboards[j].Name
	})

	return dashboards, nil
}
