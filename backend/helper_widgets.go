package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
)

func newWidget(db *sql.DB, widget string, dashboardid string, user string) error {
	d, err := getDashboard(db, dashboardid, user)

	var w Widget
	json.Unmarshal([]byte(widget), &w)
	fmt.Print(d)
	d.Widgets = append(d.Widgets, []Widget{w})
	json, err3 := json.Marshal(d.Widgets)
	if err != nil {
		return err
	}
	query := "UPDATE dashboards SET widgets = $1 where id = $2"
	err2 := db.QueryRow(query, json, dashboardid).Err()

	if err2 != nil && err3 != nil {
		return err
	}
	return nil
}

type Widgets struct {
	Rows [][]json.RawMessage `json:"rows"`
}
