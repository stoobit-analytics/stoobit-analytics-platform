package main

import (
	"context"
	"fmt"
	"net/http"

	"github.com/stoobit-analytics-backend/helper"
)

func AuthMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		cookie, err := r.Cookie("token")
		if err != nil {
			w.WriteHeader(http.StatusUnauthorized)
			fmt.Println("missing token cookie")
			return
		}

		token := cookie.Value
		if !helper.IsJWTTokenValid(token) {
			next.ServeHTTP(w, r)
			return
		}

		// User-Email aus JWT extrahieren und im Context speichern
		userEmail := helper.GetUserFromJWT(token)
		ctx := context.WithValue(r.Context(), helper.UserContextKey, userEmail)

		// Request mit neuem Context weiterleiten
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}
