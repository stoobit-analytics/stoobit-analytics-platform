package main

import (
	"database/sql"
	"fmt"
	"net/http"
	"strings"

	"github.com/lib/pq"
)

type BarChartRes struct {
	Res string `json:"res"`
}
type BarChartResValues struct {
	Key    string             `json:"key"`
	Values []BarChartResValue `json:"values"`
}
type BarChartResValue struct {
	Key    string `json:"key"`
	Values int64  `json:"value"`
}

func barChartData(db *sql.DB, w http.ResponseWriter, r *http.Request, user string) {

	fmt.Print("BarChart")
	widget, projectID := getWidgetData(w, r)

	query, args := buildChartDataQuery(widget, projectID)
	fmt.Println(query)
	fmt.Println(args)

	var res BarChartRes
	err := db.QueryRow(query, args...).Scan(&res.Res)
	//json.NewEncoder(w).Encode(res)
	fmt.Print(err)
	fmt.Println(res)
	w.Write([]byte(res.Res))
}

func buildChartDataQuery(w Widget, project_id string) (string, []any) {
	args := []any{}
	sql := ""

	//use filtered table "filtered"
	q, a, _ := generateFilteredTable(w, project_id)
	sql += q
	args = append(args, a...)

	breakDown, argBreakdown := getBreakDown(w.Breakdown, len(args)+1)
	if len(argBreakdown) > 0 {
		args = append(args, argBreakdown)
	}
	fmt.Print("TEst")
	fmt.Println(argBreakdown)
	secondBreakDown, argSecondBreakdown := getBreakDown(w.Group.Key, len(args)+1)
	if len(argSecondBreakdown) > 0 {
		args = append(args, argSecondBreakdown)
	}

	//nested bar chart
	if len(argSecondBreakdown) > 0 {
		sql +=
			fmt.Sprintf(
				`SELECT jsonb_agg(
         jsonb_build_object(
           'key', bd,
           'values', values
         )
       ) AS result
FROM (
  SELECT
    bd,
    jsonb_agg(
      jsonb_build_object(
        'key', groupKey,
        'value', event_count
      )
    ) AS values
  FROM (
    SELECT
      %v as bd,`,
				breakDown,
			)

		sql += fmt.Sprintf(
			`%v AS groupKey,
      COUNT(*) AS event_count
    FROM filtered
	WHERE %v IS NOT NULL and %v IS NOT NULL
    GROUP BY bd, groupKey
  ) counted
  GROUP BY bd
) grouped;`, secondBreakDown, secondBreakDown, breakDown,
		)
	} else {
		//flat bar chart

		sql +=
			fmt.Sprintf(
				`SELECT jsonb_agg(
         jsonb_build_object(
           'key', '',
           'values', COALESCE(values, '[]'::jsonb)
         )
       ) AS result
FROM (
  SELECT
    jsonb_agg(
      jsonb_build_object(
        'key', bd,
        'value', event_count
      )
    ) AS values
  FROM (
    SELECT
      %v as bd,`,
				breakDown,
			)
		sql += fmt.Sprintf(`
      COUNT(*) AS event_count
    FROM filtered
	WHERE %v IS NOT NULL
    GROUP BY bd
  ) as subquery);`, breakDown,
		)

	}
	return sql, args
}

func getBreakDown(s string, index int) (string, string) {
	arg := ""
	breakDown := ""
	switch {
	case s == "name":
		breakDown = "name"

	case strings.HasPrefix(s, "default"):
		breakDown = fmt.Sprintf("defaultprops->>$%v", index)
		a, _ := strings.CutPrefix(s, "default")
		arg = a

	case strings.HasPrefix(s, "custom"):
		breakDown = fmt.Sprintf("customprops->>$%v", index)
		a, _ := strings.CutPrefix(s, "custom")
		arg = a
	default:

	}
	return breakDown, arg
}

func generateFilteredTable(widget Widget, projectID string) (string, []any, error) {
	queryPrefix := "WITH filtered as (SELECT id, name, time, defaultProps, customProps"
	querySuffix := "ORDER BY time"
	if widget.UniqueUsers {
		queryPrefix = "WITH filtered as (SELECT DISTINCT ON (defaultProps ->> 'user_id') id, name, time, defaultProps, customProps"
		querySuffix = "ORDER BY (defaultProps ->> 'user_id'), time"
	}

	query := fmt.Sprintf(`
        %s
        FROM events 
        WHERE project_id = $1
          AND time BETWEEN $2 AND $3
    `, queryPrefix)

	args := []any{projectID, widget.StartTime, widget.EndTime}
	argIndex := 4

	for _, filter := range widget.Filters {
		switch {
		case filter.Key == "name":
			query += fmt.Sprintf(" AND name = ANY($%d)", argIndex)
			args = append(args, pq.Array(filter.Values))
			argIndex++

		case strings.HasPrefix(filter.Key, "default"):
			key := strings.TrimPrefix(filter.Key, "default")
			query += fmt.Sprintf(" AND defaultProps ->> $%d = ANY($%d)", argIndex, argIndex+1)
			args = append(args, key, pq.Array(filter.Values))
			argIndex += 2

		case strings.HasPrefix(filter.Key, "custom"):
			key := strings.TrimPrefix(filter.Key, "custom")
			query += fmt.Sprintf(" AND customProps ->> $%d = ANY($%d)", argIndex, argIndex+1)
			args = append(args, key, pq.Array(filter.Values))
			argIndex += 2
		}
	}

	query += "\n" + querySuffix + ") "

	return query, args, nil
}
