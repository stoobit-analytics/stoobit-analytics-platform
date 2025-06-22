package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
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
	query := "INSERT INTO wishlist(id, name, project_id, time, description, upvotes, status) values($1, $2, $3, $4, $5, $6, $7)"

	wish.Id = uuid.New()

	if _, err := db.Exec(
		query, wish.Id, wish.Name, wish.Project_id, wish.Time, wish.Description, wish.Upvotes, wish.Status,
	); err != nil {
		fmt.Println(err)
		return err
	}
	return nil
}

func deleteWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	wish, err := parseWishData(r)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}
	if removeWish(db, wish) != nil {
		http.Error(w, "Failed to delete wish", http.StatusInternalServerError)
	} else {
		w.WriteHeader(http.StatusOK)
	}
}

func removeWish(db *sql.DB, wish Wish) error {
	query := "DELETE FROM wishlist where id=$1"

	if _, err := db.Exec(
		query, wish.Id,
	); err != nil {
		fmt.Println(err)
		return err
	}
	return nil
}
func updateWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	wish, err := parseWishData(r)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}
	if changeWish(db, wish) != nil {
		http.Error(w, "Failed to update wish", http.StatusInternalServerError)
	} else {
		w.WriteHeader(http.StatusOK)
	}
}

func changeWish(db *sql.DB, wish Wish) error {
	query := `UPDATE wishlist SET name = $1, description = $2, upvotes=$3, status=$4 WHERE id = $5`
	if _, err := db.Exec(
		query, wish.Name, wish.Description, wish.Upvotes, wish.Status, wish.Id,
	); err != nil {
		fmt.Println(err)
		return err
	}
	return nil
}

func parseWishData(r *http.Request) (Wish, error) {
	var wish Wish
	err := json.NewDecoder(r.Body).Decode(&wish)
	if err != nil {
		return Wish{}, err
	}
	return wish, nil
}
