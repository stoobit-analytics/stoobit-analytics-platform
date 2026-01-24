package helper

import (
	"database/sql"
	"encoding/json"

	"github.com/google/uuid"
	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/types"
)

func GetDashboardSectionsByDashboardId(db *sql.DB, dashboardId string) ([]types.DashboardSection, error) {
	const query = `
		SELECT id, dashboard_id, title, widgets
		FROM dashboard_sections
		WHERE dashboard_id = $1
		ORDER BY title
	`
	rows, err := db.Query(query, dashboardId)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var sections []types.DashboardSection

	for rows.Next() {
		var section types.DashboardSection
		var widgetsRaw []byte

		if err := rows.Scan(
			&section.Id,
			&section.DashboardId,
			&section.Title,
			&widgetsRaw,
		); err != nil {
			return nil, err
		}

		if err := json.Unmarshal(widgetsRaw, &section.Widgets); err != nil {
			return nil, err
		}

		sections = append(sections, section)
	}

	return sections, rows.Err()
}

func CreateDashboardSection(db *sql.DB, dashboardId string, title string) (types.DashboardSection, error) {
	const query = `
		INSERT INTO dashboard_sections (id, dashboard_id, title, widgets)
		VALUES ($1, $2, $3, $4)
		RETURNING id, dashboard_id, title, widgets
	`

	widgetsJSON := []byte(`[]`)

	var created types.DashboardSection
	var widgetsRaw []byte

	id := uuid.New().String()
	err := db.QueryRow(
		query,
		id,
		dashboardId,
		title,
		widgetsJSON,
	).Scan(
		&created.Id,
		&created.DashboardId,
		&created.Title,
		&widgetsRaw,
	)
	if err != nil {
		return types.DashboardSection{}, err
	}

	if err := json.Unmarshal(widgetsRaw, &created.Widgets); err != nil {
		return types.DashboardSection{}, err
	}

	return created, nil
}

func GetDashboardSectionById(db *sql.DB, sectionId string) (types.DashboardSection, error) {
	const query = `
		SELECT id, dashboard_id, title, widgets
		FROM dashboard_sections
		WHERE id = $1
	`

	var section types.DashboardSection
	var widgetsRaw []byte

	err := db.QueryRow(query, sectionId).Scan(
		&section.Id,
		&section.DashboardId,
		&section.Title,
		&widgetsRaw,
	)
	if err != nil {
		return types.DashboardSection{}, err
	}

	if err := json.Unmarshal(widgetsRaw, &section.Widgets); err != nil {
		return types.DashboardSection{}, err
	}

	return section, nil
}

func AddWidgetToSection(db *sql.DB, sectionId string, widget api.WidgetDto) error {
	widgetJson, err := json.Marshal([]api.WidgetDto{widget})
	if err != nil {
		return err
	}

	_, err = db.Exec(`
		UPDATE dashboard_sections
		SET widgets = COALESCE(widgets, '[]'::jsonb) || $1::jsonb
		WHERE id = $2
	`, widgetJson, sectionId)

	return err
}
