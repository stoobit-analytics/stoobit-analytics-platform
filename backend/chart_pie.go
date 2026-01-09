package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"sort"
	"strings"

	"github.com/stoobit-analytics-backend/types"
)

func piechartData(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	widget, projectID := getWidgetData(w, r)
	events, err := filteredEvents(widget, projectID, db)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	data := aggregatePie(events, widget.Breakdown)
	sort.Slice(data, func(i, j int) bool {
		return data[i].Name < data[j].Name
	})

	json.NewEncoder(w).Encode(data)
}

func aggregatePie(events []types.Event, breakdown string) []PieChartResult {
	data := make(map[string]int)

	switch {
	case breakdown == "name":
		for _, e := range events {
			data[e.Name]++
		}

	case strings.HasPrefix(breakdown, "default"):
		key := breakdown[len("default"):]
		for _, e := range events {
			var props map[string]any
			if err := json.Unmarshal(e.DefaultProps, &props); err != nil {
				return make([]PieChartResult, 0)
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				data[value]++
			}
		}

	case strings.HasPrefix(breakdown, "custom"):
		key := breakdown[len("custom"):]
		for _, e := range events {
			var props map[string]any
			if err := json.Unmarshal(e.CustomProps, &props); err != nil {
				return make([]PieChartResult, 0)
			}
			value := fmt.Sprintf("%v", props[key])
			if value != "<nil>" {
				data[value]++
			}
		}

	default:
		return make([]PieChartResult, 0)
	}

	result := make([]PieChartResult, 0)
	for key := range data {
		result = append(result, PieChartResult{Name: key, Count: data[key]})
	}

	return result
}

type PieChartResult struct {
	Name  string `json:"name"`
	Count int    `json:"count"`
}
