package main

//
//import (
//	"database/sql"
//	"encoding/json"
//	"fmt"
//	"io"
//	"net/http"
//	"os"
//
//	"github.com/gorilla/mux"
//	"github.com/stoobit-analytics-backend/helper"
//)
//
//func projects(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	w.Header().Set("Content-Type", "application/json")
//	projects, err := helper.GetProjects(db, user)
//	if err != nil {
//		fmt.Println(err)
//		w.WriteHeader(404)
//		return
//	}
//	w.WriteHeader(200)
//	json, _ := json.Marshal(projects)
//	w.Write([]byte(json))
//}
//
///*
//Creates a new project in the database. Params are being parsed as json from request body.
//*/
//func newProject(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	if r.Method != http.MethodPost {
//		w.WriteHeader(http.StatusMethodNotAllowed)
//		return
//	}
//
//	result, _ := io.ReadAll(r.Body)
//
//	project := helper.Project{}
//	json.Unmarshal(result, &project)
//
//	userID, _ := helper.GetUserId(db, user)
//	projectID, err := helper.CreateProject(
//		db, project.Name, userID, project.Image, project.Platforms,
//	)
//
//	if err != nil {
//		w.WriteHeader(http.StatusInternalServerError)
//		return
//	}
//
//	w.WriteHeader(http.StatusOK)
//	w.Write([]byte(`{"id": "` + projectID + `"}`))
//}
//
///*
//Deletes a project in the database with the id being parsed from the url.
//*/
//func removeProject(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	if r.Method != http.MethodDelete {
//		http.Error(w, "Invalid request method", http.StatusMethodNotAllowed)
//		return
//	}
//
//	vars := mux.Vars(r)
//	id := vars["id"]
//
//	if id == "" {
//		http.Error(w, "Missing project ID", http.StatusBadRequest)
//		return
//	}
//
//	fmt.Println("Deleting project with ID:", id)
//
//	deleted, image, err := helper.DeleteProject(db, id)
//	if err != nil {
//		http.Error(w, fmt.Sprintf("Error deleting project: %v", err), http.StatusInternalServerError)
//		return
//	}
//
//	imagePath := "/app/images/" + image
//	_ = os.Remove(imagePath)
//
//	if deleted {
//		w.WriteHeader(http.StatusOK)
//		fmt.Fprintf(w, "Project with ID %s has been deleted\n", id)
//	} else {
//		w.WriteHeader(http.StatusConflict)
//		fmt.Fprintf(w, "Project with ID %s could not be deleted\n", id)
//	}
//}
//
//func projectData(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
//	vars := mux.Vars(r)
//	id := vars["id"]
//
//	var name, apikey string
//	query := `
//   	SELECT name, apikey
//   	FROM projects
//   	WHERE id = $1
//  		AND user_id = (
//    		SELECT id FROM users
//    		WHERE email = $2
//  		)
//	`
//
//	err := db.QueryRow(query, id, user).Scan(&name, &apikey)
//	if err != nil {
//		w.WriteHeader(http.StatusNotFound)
//		return
//	}
//
//	w.Header().Set("Content-Type", "application/json")
//	json.NewEncoder(w).Encode(map[string]string{
//		"name":   name,
//		"apikey": apikey,
//	})
//}
