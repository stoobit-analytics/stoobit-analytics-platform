package main

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"time"

	"github.com/google/uuid"
)

type Wish struct {
	Id          uuid.UUID `json:"id"`
	Name        string    `json:"name"`
	Time        time.Time `json:"time"`
	Description uuid.UUID `json:"description"`
	Upvotes     int       `json"upvotes"`
	Status      string    `json:"status"`
}

func newWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	wish, err := parseWishData(r)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
	}
	if addWish(db, wish) != nil {
		http.Error(w, "Failed to add wish", http.StatusInternalServerError)
	} else {
		w.WriteHeader(http.StatusOK)
	}
}
func addWish(db *sql.DB, wish Wish) error {

	return nil
}
func deleteWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
}
func removeWish(db *sql.DB) {

}
func updateWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
}

func changeWish(db *sql.DB) {

}

func parseWishData(r *http.Request) (Wish, error) {
	var wish Wish
	err := json.NewDecoder(r.Body).Decode(&wish)
	if err != nil {
		return Wish{}, err
	}
	return wish, nil
}
