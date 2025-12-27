import {useEffect, useRef} from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

import {Event} from "../../models/Event";
import {Widget} from "../../models/Widget";
import theme from "../../theme";

interface MapChartProps {
    widget: Widget;
    events: Event[];
    mode: "choropleth" | "coordinates";
    countryData?: Record<string, number>; // ISO_A3 → Wert
}

/* ============================
   Helper: obersten Label-Layer finden
============================ */
function getFirstLabelLayerId(map: maplibregl.Map): string | undefined {
    const layers = map.getStyle().layers;
    if (!layers) return;

    for (const layer of layers) {
        if (layer.type === "symbol") {
            return layer.id;
        }
    }
}

export default function MapChart({
                                     widget,
                                     events,
                                     mode,
                                     countryData,
                                 }: MapChartProps) {
    const mapRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!mapRef.current) return;

        const map = new maplibregl.Map({
            container: mapRef.current,
            style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
            center: [10, 50],
            zoom: 2,
        });

        map.addControl(new maplibregl.NavigationControl(), "top-right");

        map.on("load", async () => {
            const beforeId = getFirstLabelLayerId(map);

            /* ============================
               CHOROPLETH
            ============================ */
            if (mode === "choropleth" && countryData) {
                const response = await fetch(
                    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson"
                );
                const geojson = await response.json();

                geojson.features.forEach((feature: any, index: number) => {
                    feature.id = index;

                    const props = feature.properties;
                    const propValues = Object.values(props)
                        .filter(v => v != null)
                        .map(v => String(v));

                    feature.properties.value = propValues.reduce<number>((acc, val) => {
                        return acc || countryData?.[val] || 0;
                    }, 0);
                });

                map.addSource("countries", {
                    type: "geojson",
                    data: geojson,
                });

                // Länder-Fill
                const values = Object.values(countryData);
                const maxValue = Math.max(...values);
                map.addLayer(
                    {
                        id: "countries-fill",
                        type: "fill",
                        source: "countries",
                        paint: {
                            "fill-color": theme.palette.primary.main, // gleiche Farbe für alle
                            "fill-opacity": [
                                "interpolate",
                                ["linear"],
                                ["get", "value"],
                                0, 0,      // niedrigster Wert → fast transparent
                                maxValue, 0.9 // höchster Wert → sehr sichtbar
                            ]
                        },
                    },
                    beforeId
                );


                // Hover-Layer
                map.addLayer(
                    {
                        id: "countries-hover",
                        type: "fill",
                        source: "countries",
                        paint: {
                            "fill-color": [
                                "case",
                                ["boolean", ["feature-state", "hover"], false],
                                theme.palette.primary.main,
                                "transparent"
                            ],
                            "fill-opacity": [
                                "case",
                                ["boolean", ["feature-state", "hover"], false],
                                0.08,
                                0,
                            ],
                        },
                    },
                    beforeId
                );

                // Länder-Grenzen
                map.addLayer(
                    {
                        id: "countries-border",
                        type: "line",
                        source: "countries",
                        paint: {
                            "line-color": theme.palette.divider, // Grenzen aus Theme
                            "line-width": 1,
                        },
                    },
                    beforeId
                );

                /* Hover-Logik */
                let hoveredId: number | null = null;
                const popup = new maplibregl.Popup({
                    closeButton: false,
                    closeOnClick: false,
                });

                map.on("mousemove", "countries-fill", (e: any) => {
                    if (!e.features?.length) return;

                    const feature = e.features[0];
                    const id = feature.id;
                    if (id == null) return;

                    if (hoveredId !== null) {
                        map.setFeatureState({ source: "countries", id: hoveredId }, { hover: false });
                    }

                    hoveredId = id;
                    map.setFeatureState({ source: "countries", id }, { hover: true });

                    map.getCanvas().style.cursor = "pointer";

                    // Tooltip direkt an Mausposition
                    const countryName = feature.properties.NAME_EN || "Unknown";
                    const countryValue = feature.properties.value ?? 0;
                    popup
                        .setLngLat(e.lngLat) // Mauskoordinaten
                        .setHTML(`${countryName}: ${countryValue}`)
                        .addTo(map);
                });

                map.on("mouseleave", "countries-fill", () => {
                    if (hoveredId !== null) {
                        map.setFeatureState({ source: "countries", id: hoveredId }, { hover: false });
                    }
                    hoveredId = null;
                    map.getCanvas().style.cursor = "";
                    popup.remove();
                });

            }

            /* ============================
               KOORDINATEN / EVENTS
            ============================ */
            if (mode === "coordinates") {
                map.addSource("events", {
                    type: "geojson",
                    data: {
                        type: "FeatureCollection",
                        features: events.map((event) => ({
                            type: "Feature",
                            properties: {
                                title: event.name,
                            },
                            geometry: {
                                type: "Point",
                                coordinates: [
                                    event.defaultProps.lon,
                                    event.defaultProps.lat,
                                ],
                            },
                        })),
                    },
                });

                map.addLayer({
                    id: "events-circle",
                    type: "circle",
                    source: "events",
                    paint: {
                        "circle-radius": 6,
                        "circle-color": "#007AFF",
                        "circle-stroke-color": "#fff",
                        "circle-stroke-width": 1,
                    },
                });

                const popup = new maplibregl.Popup({
                    closeButton: false,
                    closeOnClick: false,
                });

                map.on("mouseenter", "events-circle", (e: any) => {
                    if (!e.features?.length) return;

                    const coordinates = e.features[0].geometry.coordinates.slice();
                    const title = e.features[0].properties.title;

                    popup.setLngLat(coordinates).setHTML(title).addTo(map);
                    map.getCanvas().style.cursor = "pointer";
                });

                map.on("mouseleave", "events-circle", () => {
                    popup.remove();
                    map.getCanvas().style.cursor = "";
                });
            }
        });

        return () => {
            map.remove();
        };
    }, [mode, events, countryData]);

    return (
        <div
            ref={mapRef}
            style={{ width: "100%", height: "100%" }}
        />
    );
}
