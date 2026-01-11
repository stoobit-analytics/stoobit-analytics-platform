package types

import (
	"time"

	"github.com/google/uuid"
)

type Wish struct {
	Id          uuid.UUID `json:"id"`
	Project_id  uuid.UUID `json:"project_id"`
	Name        string    `json:"name"`
	Time        time.Time `json:"time"`
	Description string    `json:"description"`
	Upvotes     int64     `json:"upvotes"`
	Status      string    `json:"status"`
}
