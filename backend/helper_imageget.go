package main

import (
	"database/sql"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gorilla/mux"
)

func getImage(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	// Project ID
	vars := mux.Vars(r)
	projectID := vars["id"]

	// Image ID from Project ID
	var imageID string
	err := db.QueryRow(`SELECT image FROM projects WHERE id = $1`, projectID).Scan(&imageID)
	if err != nil {
		http.Error(w, "Bild nicht gefunden", http.StatusNotFound)
		return
	}

	// Search for image file (try common image extensions)
	imagePath := ""
	extensions := []string{".jpg", ".jpeg", ".png", ".gif", ".webp"}
	for _, ext := range extensions {
		path := fmt.Sprintf("../../images/%s%s", imageID, ext)
		if _, err := os.Stat(path); err == nil {
			imagePath = path
			break
		}
	}

	if imagePath == "" {
		http.Error(w, "Bilddatei nicht gefunden", http.StatusNotFound)
		return
	}

	// Open and serve file
	file, err := os.Open(imagePath)
	if err != nil {
		http.Error(w, "Fehler beim Öffnen der Datei", http.StatusInternalServerError)
		return
	}
	defer file.Close()

	// Detect content type
	buffer := make([]byte, 512)
	_, err = file.Read(buffer)
	if err != nil {
		http.Error(w, "Fehler beim Lesen", http.StatusInternalServerError)
		return
	}
	contentType := http.DetectContentType(buffer)
	file.Seek(0, 0)

	// Response
	w.Header().Set("Content-Type", contentType)
	w.WriteHeader(http.StatusOK)
	io.Copy(w, file)
}
