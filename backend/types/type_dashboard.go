package types

type Dashboard struct {
	Name      string `json:"name"`
	Id        string `json:"id"`
	ProjectId string `json:"project_id"`

	Widgets [][]Widget `json:"widgets"`
}
