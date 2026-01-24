package helper

import (
	"database/sql"
	"errors"
	"fmt"
	"sort"
	"strings"

	"github.com/google/uuid"
	"github.com/stoobit-analytics-backend/types"
)

func CreateDashboard(db *sql.DB, projectId string, title string, subtitle string, urlId *string) (*types.Dashboard, error) {

	title = strings.TrimSpace(title)
	if title == "" {
		return nil, errors.New("title must not be empty")
	}

	var finalUrlId string
	var urlErr error
	if urlId == nil || strings.TrimSpace(*urlId) == "" {
		finalUrlId, urlErr = generateDashboardUrlId(db, projectId, title)
		if urlErr != nil {
			return nil, errors.New("project does not exist")
		}
	} else {
		finalUrlId = slugify(*urlId)
	}

	query := `
		INSERT INTO dashboards (id, title, subtitle, url_id, project_id)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, title, subtitle, url_id, project_id
	`

	id := uuid.New().String()
	var d types.Dashboard

	err := db.QueryRow(
		query,
		id,
		title,
		subtitle,
		finalUrlId,
		projectId,
	).Scan(
		&d.Id,
		&d.Title,
		&d.Subtitle,
		&d.UrlId,
		&d.ProjectId,
	)

	if err != nil {
		return nil, err
	}

	return &d, nil
}

func generateDashboardUrlId(db *sql.DB, projectId, title string) (string, error) {
	baseSlug := slugify(title)
	slug := baseSlug
	counter := 1

	for {
		var exists bool
		query := `SELECT EXISTS (
			SELECT 1 FROM dashboards WHERE project_id = $1 AND url_id = $2
		)`
		err := db.QueryRow(query, projectId, slug).Scan(&exists)
		if err != nil {
			return "", err
		}
		if !exists {
			break
		}
		counter++
		slug = fmt.Sprintf("%s-%d", baseSlug, counter)
	}

	return slug, nil
}

func DeleteDashboard(db *sql.DB, id string) (bool, error) {
	query := "DELETE FROM dashboards WHERE id = $1"
	err := db.QueryRow(query, id).Err()
	if err != nil {
		return false, err
	}
	return true, nil
}

func ValidDashboardId(db *sql.DB, dashboard_id string, user string) (bool, error) {
	var exists bool
	query := "SELECT EXISTS (SELECT 1 FROM users WHERE email = $1 and $2 in (select id from dashboards where project_id in (select id from projects where user_id = (select id from users where email = $1))))"

	err := db.QueryRow(query, user, dashboard_id).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func GetDashboardByUrlId(db *sql.DB, dashboardUrlId string) (types.Dashboard, error) {
	query := `
		SELECT id, title, subtitle, url_id, project_id
		FROM dashboards
		WHERE url_id = $1
	`

	var d types.Dashboard
	err := db.QueryRow(query, dashboardUrlId).Scan(&d.Id, &d.Title, &d.Subtitle, &d.UrlId, &d.ProjectId)

	return d, err
}

func GetDashboards(db *sql.DB, projectid string) ([]types.Dashboard, error) {
	query := `
	SELECT *
	FROM dashboards
	WHERE project_id = $1
	`
	rows, err := db.Query(query, projectid)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var dashboards []types.Dashboard

	for rows.Next() {
		var dashboard types.Dashboard
		if err := rows.Scan(&dashboard.Id, &dashboard.Title, &dashboard.Subtitle, &dashboard.UrlId, &dashboard.ProjectId); err != nil {
			fmt.Println(err)
			return dashboards, err
		}

		dashboards = append(dashboards, dashboard)
	}
	if err = rows.Err(); err != nil {
		return dashboards, err
	}

	sort.Slice(dashboards, func(i, j int) bool {
		return dashboards[i].Title < dashboards[j].Title
	})

	return dashboards, nil
}
