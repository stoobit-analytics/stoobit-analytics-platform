package types

type DashboardSection struct {
	Id          string   `json:"id"`
	DashboardId string   `json:"dashboard_id"`
	Title       string   `json:"title"`
	Widgets     []Widget `json:"widgets"`
}
