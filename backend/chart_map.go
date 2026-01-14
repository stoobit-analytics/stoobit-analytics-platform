package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/stoobit-analytics-backend/helper"
	"github.com/stoobit-analytics-backend/types"
)

/* =========================
   Public Handler
========================= */

func mapWidget(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {
	widget, projectID := helper.GetWidgetData(w, r)

	events, err := helper.FilteredEvents(widget, projectID, db)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	key := extractBreakdownKey(widget.Breakdown)
	response := buildMapResponse(events, key, widget.Breakdown)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}

/* =========================
   Response Types
========================= */

type MapResponse struct {
	Type string      `json:"type"` // "countries" | "coordinates"
	Data interface{} `json:"data"`
}

type CoordinatePoint struct {
	Lon float64 `json:"lon"`
	Lat float64 `json:"lat"`
}

/* =========================
   Core Logic
========================= */

func buildMapResponse(events []types.Event, key, breakdown string) MapResponse {
	points := []CoordinatePoint{}
	countries := map[string]int{}

	for _, e := range events {
		value := extractValue(e, key, breakdown)
		if value == "" {
			continue
		}

		if lon, lat, ok := parseCoordinates(value); ok {
			points = append(points, CoordinatePoint{
				Lon: lon,
				Lat: lat,
			})
		} else {
			countries[value]++
		}
	}

	if len(points) > 0 {
		return MapResponse{
			Type: "coordinates",
			Data: points,
		}
	}

	return MapResponse{
		Type: "countries",
		Data: countries,
	}
}

/* =========================
   Value Extraction
========================= */

func extractBreakdownKey(breakdown string) string {
	if strings.HasPrefix(breakdown, "default") {
		return strings.TrimPrefix(breakdown, "default")
	}
	if strings.HasPrefix(breakdown, "custom") {
		return strings.TrimPrefix(breakdown, "custom")
	}
	return breakdown
}

func extractValue(e types.Event, key, breakdown string) string {
	// DefaultProps zuerst
	if strings.HasPrefix(breakdown, "default") || breakdown == key {
		if v := extractFromJSON(e.DefaultProps, key); v != "" {
			return v
		}
	}

	// Fallback: CustomProps
	if strings.HasPrefix(breakdown, "custom") || true {
		return extractFromJSON(e.CustomProps, key)
	}

	return ""
}

func extractFromJSON(raw []byte, key string) string {
	var props map[string]any
	if err := json.Unmarshal(raw, &props); err != nil {
		return ""
	}

	if v, ok := props[key]; ok && v != nil {
		return fmt.Sprintf("%v", v)
	}

	return ""
}

/* =========================
   Coordinate Parsing
========================= */

func parseCoordinates(input string) (lon, lat float64, ok bool) {
	input = strings.TrimSpace(input)

	// geo:lat,lon
	if strings.HasPrefix(input, "geo:") {
		input = strings.TrimPrefix(input, "geo:")
	}

	// "map[lat:.. lon:..]"
	if strings.HasPrefix(input, "map[") && strings.HasSuffix(input, "]") {
		content := strings.TrimPrefix(input, "map[")
		content = strings.TrimSuffix(content, "]")
		content = strings.TrimSpace(content)

		// Erwartet "lat:48.0893 lon:11.5232"
		re := regexp.MustCompile(`lat:([-\d.]+)\s+lon:([-\d.]+)`)
		if matches := re.FindStringSubmatch(content); matches != nil {
			lat, _ = strconv.ParseFloat(matches[1], 64)
			lon, _ = strconv.ParseFloat(matches[2], 64)
			return lon, lat, true
		}
	}

	// Decimal pair
	if m := decimalPairRe.FindStringSubmatch(input); m != nil {
		a, _ := strconv.ParseFloat(m[1], 64)
		b, _ := strconv.ParseFloat(m[3], 64)

		// Latitude ist immer |lat| <= 90
		if math.Abs(a) <= 90 {
			return b, a, true
		}
		return a, b, true
	}

	// DMS
	if strings.ContainsAny(input, "NS") && strings.ContainsAny(input, "EW") {
		parts := strings.Fields(input)
		if len(parts) != 2 {
			return 0, 0, false
		}

		lat, err1 := parseDMS(parts[0])
		lon, err2 := parseDMS(parts[1])
		if err1 == nil && err2 == nil {
			return lon, lat, true
		}
	}

	return 0, 0, false
}

/* =========================
   DMS Helpers
========================= */

var decimalPairRe = regexp.MustCompile(`^(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)$`)

func parseDMS(s string) (float64, error) {
	re := regexp.MustCompile(`(\d+)°\s*(\d+)′\s*([\d.]+)″\s*([NSEW])`)
	m := re.FindStringSubmatch(s)
	if m == nil {
		return 0, fmt.Errorf("invalid DMS")
	}

	d, _ := strconv.ParseFloat(m[1], 64)
	min, _ := strconv.ParseFloat(m[2], 64)
	sec, _ := strconv.ParseFloat(m[3], 64)
	dir := m[4]

	val := d + min/60 + sec/3600
	if dir == "S" || dir == "W" {
		val = -val
	}

	return val, nil
}
