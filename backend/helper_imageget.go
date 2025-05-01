package main

import (
	"database/sql"
	"io"
	"net/http"
	"os"
	"path/filepath"

	"github.com/gorilla/mux"
)

func getImage(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	vars := mux.Vars(r)
	projectID := vars["id"]

	// Get Image Filename
	var imageFilename string
	err := db.QueryRow(`SELECT image FROM projects WHERE id = $1`, projectID).Scan(&imageFilename)
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}

	// Load Image
	imagePath := filepath.Join("../../images", imageFilename)
	file, err := os.Open(imagePath)

	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	defer file.Close()

	// Set MIME Type
	buffer := make([]byte, 512)
	_, err = file.Read(buffer)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}
	contentType := http.DetectContentType(buffer)
	file.Seek(0, 0)

	// Response
	w.Header().Set("Content-Type", contentType)
	w.WriteHeader(http.StatusOK)

	io.Copy(w, file)
}
