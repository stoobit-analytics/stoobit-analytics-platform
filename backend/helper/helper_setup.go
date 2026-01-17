package helper

import (
	"database/sql"
	"fmt"
)

func SetupUsers(db *sql.DB) {
	count, _ := GetUserAmount(db)
	if count == 0 {
		hashedPassword, _ := HashPassword("12345678")
		CreateUser(db, "Admin", "admin@email.com", hashedPassword)
		fmt.Println("Created default user [email: admin@email.com, password: 12345678]")
	}
}
