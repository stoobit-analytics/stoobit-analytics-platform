package helper

import "net/http"

func IsAuthenticated(r *http.Request) (string, bool) {
	userEmail, ok := r.Context().Value(UserContextKey).(string)
	isAuthenticated := ok
	return userEmail, isAuthenticated
}
