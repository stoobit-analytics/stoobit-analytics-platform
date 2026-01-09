package types

import (
	"encoding/json"
	"time"
)

type Event struct {
	ID           string          `json:"id"`
	Name         string          `json:"name"`
	DefaultProps json.RawMessage `json:"defaultProps"`
	CustomProps  json.RawMessage `json:"customProps"`
	Time         time.Time       `json:"time"`
}
