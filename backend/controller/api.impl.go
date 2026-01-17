package controller

import (
	"database/sql"

	api "github.com/stoobit-analytics-backend/generated"
)

type APIController struct {
	DB *sql.DB
}

// sicherstellen, dass das Interface erfüllt ist
var _ api.ServerInterface = (*APIController)(nil)

func NewAPIController(db *sql.DB) *APIController {
	return &APIController{
		DB: db,
	}
}
