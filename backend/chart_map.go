package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)

func mapWidget(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	widget, projectID := getWidgetData(w, r)

	events, err := filteredEvents(widget, projectID, db)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	if len(events) == 0 {
		json.NewEncoder(w).Encode(map[string]int{})
		return
	}

	// Extrahiere den tatsächlichen Key
	key := widget.Breakdown
	if strings.HasPrefix(key, "default") {
		key = key[len("default"):]
	} else if strings.HasPrefix(key, "custom") {
		key = key[len("custom"):]
	}

	data := aggregateMap(events, key, widget.Breakdown)
	json.NewEncoder(w).Encode(data)
}

func aggregateMap(events []Event, key string, breakdown string) map[string]int {
	data := make(map[string]int)

	for _, e := range events {
		var value string

		// DefaultProps prüfen, falls Breakdown "default"
		if strings.HasPrefix(breakdown, "default") || breakdown == key {
			var props map[string]any
			if err := json.Unmarshal(e.DefaultProps, &props); err == nil {
				if v, ok := props[key]; ok && v != nil {
					value = fmt.Sprintf("%v", v)
				}
			}
		}

		// CustomProps prüfen, falls Breakdown "custom" oder DefaultProps leer war
		if strings.HasPrefix(breakdown, "custom") || value == "" {
			var props map[string]any
			if err := json.Unmarshal(e.CustomProps, &props); err == nil {
				if v, ok := props[key]; ok && v != nil {
					value = fmt.Sprintf("%v", v)
				}
			}
		}

		if value != "" {
			data[value]++
		}
	}

	return data
}
