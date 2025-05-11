# Widget Beispiele 
> [!NOTE]  
> `"system_event"` entspricht keinen Properties, sondern einem Event.

## Pie Chart
### Version 1
Ein Kreisdiagramm, das die Events `"Sign In"` und `"Register"` anzeigt, gefiltert nach dem Betriebssystem `"Android"` und heruntergebrochen auf alle Städte (`city` ist eine Default Property; für jede Stadt ein Sektor des Diagramms). 
Hat ein User sich mehrmals registriert und angemeldet, so werden alle Events in das Diagramm miteinbezogen (`"uniqueUsers" : false`). Ersetzt man das `false` durch `true` so wird pro User nur ein Event miteinbezogen (auch wenn es sich um mehrere verschiedene Events handelt). 

```json
{
  "breakdown" : "city",
  "endTime" : "2025-05-10T21:22:21Z",
  "filters" : [
    {
      "key" : "system_event",
      "values" : [
        "Sign In",
        "Register"
      ]
    },
    {
      "key" : "os",
      "values" : [
        "Android"
      ]
    }
  ],
  "startTime" : "2025-05-03T21:22:21Z",
  "type" : "piechart",
  "uniqueUsers" : false
}
```

### Version 2
Fügt man den Filtern folgenden Eintrag hinzu, so werden genau drei Sektoren, nämlich München, Berlin und Hamburg angezeigt.

```json
{
  "key" : "city",
  "values" : [
    "München", "Berlin", "Hamburg"
  ]
}
```

### Version 3
Ein Kreisdiagramm, das die Events `"Create Project"` und `"Delete Project"` anzeigt, gefiltert nach dem Betriebssystem `"Android"` und `"iOS"` und heruntergebrochen auf eben diese gefilterten Events (`"Create Project"` und `"Delete Project"` sind jeweils ein Sektor des Kreisdiagramms). 
Hat ein User sich mehrmals registriert und angemeldet, so werden alle Events in das Diagramm miteinbezogen (`"uniqueUsers" : false`). Ersetzt man das `false` durch `true` so wird pro User nur ein Event miteinbezogen (auch wenn es sich um mehrere verschiedene Events handelt). 

```json
{
  "breakdown" : "system_event",
  "endTime" : "2025-05-11T07:34:11Z",
  "filters" : [
    {
      "key" : "system_event",
      "values" : [
        "Create Project",
        "Delete Project"
      ]
    },
    {
      "key" : "os",
      "values" : [
        "Android",
        "iOS"
      ]
    }
  ],
  "startTime" : "2025-05-04T07:34:11Z",
  "type" : "piechart",
  "uniqueUsers" : false
}
```

## Line Chart
### Version 1
