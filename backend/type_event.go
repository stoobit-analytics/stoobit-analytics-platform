package main

import (
	"encoding/json"
	"time"
)

type Event struct {
	Name         string          `json:"name"`
	DefaultProps json.RawMessage `json:"defaultProps"`
	CustomProps  json.RawMessage `json:"customProps"`
	Time         time.Time       `json:"time"`
}
