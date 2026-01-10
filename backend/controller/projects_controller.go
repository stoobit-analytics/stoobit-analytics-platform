package controller

import (
	"encoding/json"
	"fmt"
	"image"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"

	"github.com/disintegration/imaging"
	"github.com/google/uuid"
	"github.com/stoobit-analytics-backend/helper"
)

func (A APIController) GetProjects(w http.ResponseWriter, r *http.Request) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	projects, err := helper.GetProjects(A.DB, userEmail)
	if err != nil {
		fmt.Println(err)
		w.WriteHeader(404)
		return
	}
	w.WriteHeader(200)
	json, _ := json.Marshal(projects)
	w.Write([]byte(json))
}

func (A APIController) PostNewproject(w http.ResponseWriter, r *http.Request) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}

	result, _ := io.ReadAll(r.Body)

	project := helper.Project{}
	json.Unmarshal(result, &project)

	userID, _ := helper.GetUserId(A.DB, userEmail)
	projectID, err := helper.CreateProject(
		A.DB, project.Name, userID, project.Image, project.Platforms,
	)

	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
	w.Write([]byte(`{"id": "` + projectID + `"}`))
}

func (A APIController) DeleteDeleteprojectId(w http.ResponseWriter, r *http.Request, id string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	if id == "" {
		http.Error(w, "Missing project ID", http.StatusBadRequest)
		return
	}

	fmt.Println("Deleting project with ID:", id)

	deleted, image, err := helper.DeleteProject(A.DB, id)
	if err != nil {
		http.Error(w, fmt.Sprintf("Error deleting project: %v", err), http.StatusInternalServerError)
		return
	}

	imagePath := "/app/images/" + image
	_ = os.Remove(imagePath)

	if deleted {
		w.WriteHeader(http.StatusOK)
		fmt.Fprintf(w, "Project with ID %s has been deleted\n", id)
	} else {
		w.WriteHeader(http.StatusConflict)
		fmt.Fprintf(w, "Project with ID %s could not be deleted\n", id)
	}
}

func (A APIController) GetProjectDataId(w http.ResponseWriter, r *http.Request, id string) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	userEmail, ok := r.Context().Value(helper.UserContextKey).(string)
	if !ok {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	var name, apikey string
	query := `
   	SELECT name, apikey
   	FROM projects 
   	WHERE id = $1
  		AND user_id = (
    		SELECT id FROM users 
    		WHERE email = $2
  		)
	`

	err := A.DB.QueryRow(query, id, userEmail).Scan(&name, &apikey)
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"name":   name,
		"apikey": apikey,
	})
}

func (A APIController) GetProjectImage(w http.ResponseWriter, r *http.Request, id string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	// Get Image Filename
	var imageFilename string
	err := A.DB.QueryRow(`SELECT image FROM projects WHERE id = $1`, id).Scan(&imageFilename)
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}

	// Load Image
	imagePath := filepath.Join("/app/images", imageFilename)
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

func ensureImageDir(dir string) error {
	return os.MkdirAll(dir, 0755) // Creates dir and all necessary parents
}

func (A APIController) SetProjectImage(w http.ResponseWriter, r *http.Request, id string) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	// Usage:
	imageDir := "/app/images"
	if err := ensureImageDir(imageDir); err != nil {
		log.Printf("Failed to create directory: %v", err)
		http.Error(w, "Failed to create directory", http.StatusInternalServerError)
		return
	}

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

	// Store resized Image
	srcImage, _, err := image.Decode(file)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}

	resizedImage := imaging.Resize(srcImage, 360, 360, imaging.Lanczos)

	outputPath := imageDir + "/" + fileName
	err = imaging.Save(resizedImage, outputPath)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	// Store Image ID
	query := `UPDATE projects SET image = $1 WHERE id = $2`
	_, err = A.DB.Exec(query, fileName, id)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
}
