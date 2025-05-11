package main

import "time"

type Widget struct {
	Type        string `json:"type"`
	UniqueUsers bool   `json:"unique_users"`

	Breakdown string   `json:"breakdown"`
	Filters   []Filter `json:"filters"`

	StartTime time.Time `json:"start_time"`
	EndTime   time.Time `json:"end_time"`
}

type Filter struct {
	Key    string   `json:"key"`
	Values []string `json:"values"`
}
