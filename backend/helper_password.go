package main

import "golang.org/x/crypto/bcrypt"

func GetPasswordFromDB(user string) string {
	return ""
}

func VerifyPassword(password, hash string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
	return err == nil
}
