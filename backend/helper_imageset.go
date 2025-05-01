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

	// Load Image and Image Name
	r.ParseMultipartForm(10 << 20)

	file, handler, err := r.FormFile("image")
	if err != nil {
		http.Error(w, "Fehler beim Lesen der Datei", http.StatusBadRequest)
		return
	}
	defer file.Close()

	ext := filepath.Ext(handler.Filename)

	imageID := uuid.New().String()
	fileName := fmt.Sprintf("%s%s", imageID, ext)

	// Store Image ID
	query := `UPDATE projects SET image = $1 WHERE id = $2`
	_, err = db.Exec(query, fileName, projectID)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	// Store Image
	dst, err := os.Create("../../images/" + fileName)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	defer dst.Close()
	io.Copy(dst, file)

	// Write Response
	w.WriteHeader(http.StatusOK)
}
