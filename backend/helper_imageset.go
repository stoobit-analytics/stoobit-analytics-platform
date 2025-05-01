package main

import (
	"database/sql"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"

	"github.com/google/uuid"
	"github.com/gorilla/mux"
)

func setImage(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	// Load Project ID
	vars := mux.Vars(r)
	projectID := vars["id"]

	// Load Image
	r.ParseMultipartForm(10 << 20)

	file, handler, err := r.FormFile("image")
	if err != nil {
		http.Error(w, "Fehler beim Lesen der Datei", http.StatusBadRequest)
		return
	}
	defer file.Close()

	imageID := uuid.New().String()

	// Store Image ID
	query := `UPDATE projects SET image = $1 WHERE id = $2`
	_, err = db.Exec(query, imageID, projectID)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	// Store Image
	ext := filepath.Ext(handler.Filename)
	newFileName := fmt.Sprintf("%s%s", imageID, ext)

	dst, err := os.Create("../../images/" + newFileName)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	defer dst.Close()
	io.Copy(dst, file)

	// Write Response
	w.WriteHeader(http.StatusOK)
}
