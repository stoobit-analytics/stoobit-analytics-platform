package main

//
//import (
//	"database/sql"
//	"net/http"
//	"time"
//)
//
//func signOut(db *sql.DB, w http.ResponseWriter, r *http.Request) {
//	cookie := http.Cookie{
//		Name:     "token",
//		Value:    "",
//		Expires:  time.Unix(0, 0),
//		MaxAge:   -1,
//		SameSite: http.SameSiteLaxMode,
//		HttpOnly: true,
//		Path:     "/",
//	}
//	cookie2 := http.Cookie{
//		Name:     "signedin",
//		Value:    "false",
//		SameSite: http.SameSiteLaxMode,
//		Path:     "/",
//	}
//
//	http.SetCookie(w, &cookie)
//	http.SetCookie(w, &cookie2)
//	w.Write([]byte("logout"))
//}
