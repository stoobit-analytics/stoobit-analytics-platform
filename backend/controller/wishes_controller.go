package controller

import (
	"encoding/json"
	"net/http"

	"github.com/stoobit-analytics-backend/helper"
)

func (A APIController) PostUpdatewish(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	wish, err := helper.ParseWishData(r)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}
	if helper.ChangeWish(A.DB, wish) != nil {
		http.Error(w, "Failed to update wish", http.StatusInternalServerError)
	} else {
		w.WriteHeader(http.StatusOK)
	}
}

func (A APIController) PostNewwish(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	wish, err := helper.ParseWishData(r)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
	}
	if helper.AddWish(A.DB, wish) != nil {
		http.Error(w, "Failed to add wish", http.StatusInternalServerError)
	} else {
		w.WriteHeader(http.StatusOK)
	}
}

func (A APIController) PostDeletewish(w http.ResponseWriter, r *http.Request) {
	_, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	wish, err := helper.ParseWishData(r)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}
	if helper.RemoveWish(A.DB, wish) != nil {
		http.Error(w, "Failed to delete wish", http.StatusInternalServerError)
	} else {
		w.WriteHeader(http.StatusOK)
	}
}

func (A APIController) GetAllwishesProjectid(w http.ResponseWriter, r *http.Request, projectid string) {

	userEmail, isAuthenticated := helper.IsAuthenticated(r)
	if !isAuthenticated {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}

	ws, err := helper.GetWishes(A.DB, projectid, userEmail)
	if err != nil {
		http.Error(w, "Failed to read wishes", http.StatusInternalServerError)
	} else {
		w.WriteHeader(http.StatusOK)
	}

	//return list as json array
	json, err := json.Marshal(ws)
	if err != nil {
		http.Error(w, "Failed to list wishes", http.StatusConflict)
		return
	}

	w.Write(json)
}
