package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"fmt"
//	"net/http"
//
//	"github.com/google/uuid"
//	"github.com/gorilla/mux"
//	"github.com/stoobit-analytics-backend/helper"
//	"github.com/stoobit-analytics-backend/types"
//)
//
//// handler for all wishes
//func allWishes(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	//extract project id
//	vars := mux.Vars(r)
//	id := vars["projectid"]
//	ws, err := helper.GetWishes(db, id, user)
//	if err != nil {
//		http.Error(w, "Failed to read wishes", http.StatusInternalServerError)
//	} else {
//		w.WriteHeader(http.StatusOK)
//	}
//
//	//return list as json array
//	json, err := json.Marshal(ws)
//	if err != nil {
//		http.Error(w, "Failed to list wishes", http.StatusConflict)
//		return
//	}
//
//	w.Write([]byte(json))
//}
//
//func newWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	wish, err := helper.ParseWishData(r)
//	if err != nil {
//		http.Error(w, "Invalid JSON", http.StatusBadRequest)
//	}
//	if addWish(db, wish) != nil {
//		http.Error(w, "Failed to add wish", http.StatusInternalServerError)
//	} else {
//		w.WriteHeader(http.StatusOK)
//	}
//}
//
//func addWish(db *sql.DB, wish types.Wish) error {
//	query := "INSERT INTO wishlist(id, name, project_id, time, description, upvotes, status) values($1, $2, $3, $4, $5, $6, $7)"
//
//	wish.Id = uuid.New()
//
//	if _, err := db.Exec(
//		query, wish.Id, wish.Name, wish.Project_id, wish.Time, wish.Description, wish.Upvotes, wish.Status,
//	); err != nil {
//		fmt.Println(err)
//		return err
//	}
//	return nil
//}
//
//func deleteWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	wish, err := helper.ParseWishData(r)
//	if err != nil {
//		http.Error(w, "Invalid JSON", http.StatusBadRequest)
//		return
//	}
//	if helper.RemoveWish(db, wish) != nil {
//		http.Error(w, "Failed to delete wish", http.StatusInternalServerError)
//	} else {
//		w.WriteHeader(http.StatusOK)
//	}
//}
//
//func updateWish(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	wish, err := helper.ParseWishData(r)
//	if err != nil {
//		http.Error(w, "Invalid JSON", http.StatusBadRequest)
//		return
//	}
//	if helper.ChangeWish(db, wish) != nil {
//		http.Error(w, "Failed to update wish", http.StatusInternalServerError)
//	} else {
//		w.WriteHeader(http.StatusOK)
//	}
//}
