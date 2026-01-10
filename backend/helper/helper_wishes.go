package helper

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/google/uuid"
	"github.com/stoobit-analytics-backend/types"
)

func AddWish(db *sql.DB, wish types.Wish) error {
	query := "INSERT INTO wishlist(id, name, project_id, time, description, upvotes, status) values($1, $2, $3, $4, $5, $6, $7)"

	wish.Id = uuid.New()

	if _, err := db.Exec(
		query, wish.Id, wish.Name, wish.Project_id, wish.Time, wish.Description, wish.Upvotes, wish.Status,
	); err != nil {
		fmt.Println("Error in AddWish")
		return err
	}
	return nil
}

func GetWishes(db *sql.DB, project_id string, user string) ([]types.Wish, error) {
	query := `
	SELECT id, name, project_id, time, description, upvotes, status from wishlist
	WHERE project_id = $1
  	AND project_id IN
    (SELECT id
     FROM projects
     WHERE user_id =
         (SELECT id
          FROM users
          WHERE email = $2
		)
	)
	ORDER BY time desc
	`
	rows, err := db.Query(query, project_id, user)
	if err != nil {
		fmt.Print(err)
		return nil, err
	}
	defer rows.Close()

	var wishes []types.Wish

	for rows.Next() {
		var wish types.Wish
		if err := rows.Scan(&wish.Id, &wish.Name, &wish.Project_id, &wish.Time, &wish.Description, &wish.Upvotes, &wish.Status); err != nil {
			fmt.Println(err)
			return wishes, err
		}

		wishes = append(wishes, wish)
	}
	if err = rows.Err(); err != nil {
		return []types.Wish{}, err
	}

	return wishes, nil
}

func ChangeWish(db *sql.DB, wish types.Wish) error {
	query := `UPDATE wishlist SET name = $1, description = $2, upvotes=$3, status=$4 WHERE id = $5`
	if _, err := db.Exec(
		query, wish.Name, wish.Description, wish.Upvotes, wish.Status, wish.Id,
	); err != nil {
		fmt.Println(err)
		return err
	}
	return nil
}

func RemoveWish(db *sql.DB, wish types.Wish) error {
	query := "DELETE FROM wishlist where id=$1"

	if _, err := db.Exec(
		query, wish.Id,
	); err != nil {
		fmt.Println(err)
		return err
	}
	return nil
}

func ParseWishData(r *http.Request) (types.Wish, error) {
	var wish types.Wish
	err := json.NewDecoder(r.Body).Decode(&wish)
	if err != nil {
		return types.Wish{}, err
	}
	return wish, nil
}
