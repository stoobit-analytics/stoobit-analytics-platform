package controller

import (
	"encoding/json"
	"fmt"
	"net/http"
	"time"

	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/helper"
)

func (A APIController) PostRegister(w http.ResponseWriter, r *http.Request) {
	email, password, ok := r.BasicAuth()
	if !ok {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	var data api.PostRegisterJSONBody
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}

	if exists, err := helper.UserExists(A.DB, email); err != nil || exists {
		w.WriteHeader(http.StatusConflict)
		return
	}

	hashedPassword, _ := helper.HashPassword(password)
	helper.CreateUser(A.DB, data.Name, email, hashedPassword)

	token := helper.CreateJWTToken(email)

	w.WriteHeader(http.StatusOK)
	w.Write([]byte(`{ "token": "` + token + `" }`))
}

func (A *APIController) PostSignin(w http.ResponseWriter, r *http.Request) {
	email, password, ok := r.BasicAuth()
	if !ok {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	hashedPassword, err := helper.GetUserPassword(A.DB, email)
	if err != nil {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	if helper.VerifyPassword(password, hashedPassword) {
		token := helper.CreateJWTToken(email)
		expiryTime := time.Now().Add(time.Hour * 24)

		cookie := http.Cookie{
			Name:     "token",
			Value:    token,
			SameSite: http.SameSiteLaxMode,
			HttpOnly: true,
			Expires:  expiryTime,
			Path:     "/",
		}

		cookie2 := http.Cookie{
			Name:     "signedin",
			Value:    "true",
			SameSite: http.SameSiteLaxMode,
			Expires:  expiryTime,
			Path:     "/",
		}

		http.SetCookie(w, &cookie)
		http.SetCookie(w, &cookie2)

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"token":"` + token + `"}`))

		fmt.Println("Successfull signin with email \"" + email + "\"")
	} else {
		fmt.Println("Unsuccessful signin attempt with email \"" + email + "\"")
		w.WriteHeader(http.StatusUnauthorized)
	}
}

func (A APIController) PostSignout(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	cookie := http.Cookie{
		Name:     "token",
		Value:    "",
		Expires:  time.Unix(0, 0),
		MaxAge:   -1,
		SameSite: http.SameSiteLaxMode,
		HttpOnly: true,
		Path:     "/",
	}
	cookie2 := http.Cookie{
		Name:     "signedin",
		Value:    "false",
		SameSite: http.SameSiteLaxMode,
		Path:     "/",
	}

	http.SetCookie(w, &cookie)
	http.SetCookie(w, &cookie2)
	w.Write([]byte("logout"))
}

func (A APIController) GetUserdata(w http.ResponseWriter, r *http.Request) {
	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	query := "SELECT name FROM users WHERE email = $1"

	var name string
	err := A.DB.QueryRow(query, userEmail).Scan(&name)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		return
	}

	response := api.UserProfile{
		Name:  name,
		Email: userEmail,
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(response)
}

func (A APIController) GetProfile(w http.ResponseWriter, r *http.Request) {

	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	username, _ := helper.GetUserName(A.DB, userEmail)

	response := api.UserProfile{
		Name:  username,
		Email: userEmail,
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(response)
}

func (A APIController) PostDeleteprofile(w http.ResponseWriter, r *http.Request) {

	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	if helper.DeleteAccount(A.DB, userEmail) {
		cookie := http.Cookie{
			Name:     "token",
			Value:    "",
			SameSite: http.SameSiteLaxMode,
			HttpOnly: true,
		}
		http.SetCookie(w, &cookie)
		w.WriteHeader(http.StatusOK)
	} else {
		w.WriteHeader(http.StatusConflict)
	}
}

func (A APIController) GetVerifyToken(w http.ResponseWriter, r *http.Request) {

	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}
