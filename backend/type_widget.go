package main

import (
	"github.com/google/uuid"
)

type Widget struct {
	Title       string `json:"title"`
	Description string `json:"description"`

	ProjectId uuid.UUID `json:"project_id"`

	Type        string `json:"type"`
	UniqueUsers bool   `json:"unique_users"`

	Breakdown string `json:"breakdown"`
	Group     Tag    `json:"group"`
	Filters   []Tag  `json:"filters"`

	StartTime string `json:"start_time"`
	EndTime   string `json:"end_time"`
}

type Tag struct {
	Key    string   `json:"key"`
	Values []string `json:"values"`
}
