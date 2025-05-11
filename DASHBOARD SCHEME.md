## Dashboard Data Scheme

Dashboard:


```go
type Dashboard struct {
	Name      string `json:"name"`
	Id        string `json:"id"`
	ProjectId string `json:"project_id"`

	Widgets [][]Widget `json:"widgets"`
}
```

Widget:
```go
type Widget struct {
	Type        string `json:"type"`
	UniqueUsers bool   `json:"unique_users"`

	Breakdown string   `json:"breakdown"`
	Filters   []Filter `json:"filters"`

	StartTime time.Time `json:"start_time"`
	EndTime   time.Time `json:"end_time"`
}
```

Filter:
```go
type Filter struct {
	Key    string   `json:"key"`
	Values []string `json:"values"`
}
```

