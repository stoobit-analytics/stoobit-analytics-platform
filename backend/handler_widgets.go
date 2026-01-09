package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"fmt"
//	"io"
//	"net/http"
//
//	"github.com/gorilla/mux"
//	"github.com/stoobit-analytics-backend/types"
//)
//
//func addWidget(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	vars := mux.Vars(r)
//	id := vars["id"]
//
//	body, err := io.ReadAll(r.Body)
//	if err != nil {
//		http.Error(w, "Failed to read request body", http.StatusBadRequest)
//		return
//	}
//	defer r.Body.Close()
//
//	var widgets [][]types.Widget
//	err = json.Unmarshal(body, &widgets)
//	if err != nil {
//		fmt.Println(err)
//		http.Error(w, "Invalid JSON", http.StatusBadRequest)
//		return
//	}
//
//	widgetsJSON, err := json.Marshal(widgets)
//	if err != nil {
//		http.Error(w, "Failed to encode widgets", http.StatusInternalServerError)
//		return
//	}
//
//	_, err = db.Exec(`
//        UPDATE dashboards
//        SET widgets = $1
//        WHERE id = $2
//    `, widgetsJSON, id)
//	if err != nil {
//		http.Error(w, "Failed to update dashboard", http.StatusInternalServerError)
//		fmt.Println(err)
//		return
//	}
//
//	w.WriteHeader(http.StatusOK)
//}
