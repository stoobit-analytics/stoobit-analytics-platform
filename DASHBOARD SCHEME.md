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
	Type string `json:"type"` 

	Filters   []Tag `json:"filters"`
	Breakdown Tag   `json:"breakdown"`

	StartTime time.Time `json:"start_time"`
	EndTime   time.Time `json:"end_time"`
}
```

Tag:
```go
type Tag struct {
	Key   string `json:"key"`
	Values []string `json:"values"`
}
```

