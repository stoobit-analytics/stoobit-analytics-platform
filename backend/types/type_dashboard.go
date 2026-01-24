package types

type Dashboard struct {
	Id        string `json:"id"`
	Title     string `json:"title"`
	Subtitle  string `json:"subtitle"`
	UrlId     string `json:"url_id"`
	ProjectId string `json:"project_id"`
}
