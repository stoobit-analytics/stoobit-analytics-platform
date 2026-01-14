import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

import { Widget } from "../../models/Widget";

import '../../styling/mapstyling.css';
import {useColorScheme, useTheme} from "@mui/material/styles";

interface MapChartProps {
    widget: Widget;
    mapType: "coordinates" | "countries";
    data: Record<string, number> | { lon: number; lat: number }[];
}

/* ============================
   Helper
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

/* ============================
   Component
============================ */
export default function MapChart({ widget, mapType, data }: MapChartProps) {
    const mapRef = useRef<HTMLDivElement | null>(null);
    const { mode } = useColorScheme();

    const theme = useTheme();
    const palette =
        (theme as any).colorSchemes[mode ?? "light"].palette;

    useEffect(() => {
        if (!mapRef.current) return;

        const map = new maplibregl.Map({
            container: mapRef.current,
            style: mode == "light" ? "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json" : "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
            center: [10, 50],
            zoom: 2,
        });
        map.dragRotate.disable();
        map.touchZoomRotate.disableRotation();
        map.keyboard.disableRotation();

        map.addControl(new maplibregl.NavigationControl({showCompass: false}), "top-right");

        map.on("load", async () => {
            const beforeId = getFirstLabelLayerId(map);

            /* ============================
               CHOROPLETH
            ============================ */
            if (mapType === "countries") {
                const countryData = data as Record<string, number>;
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
                            "fill-color": palette.primary.main,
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
                                palette.primary.main,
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
                            "line-color": palette.divider,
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
            if (mapType === "coordinates") {
                const coordinateData = data as { lon: number; lat: number }[];

                map.addSource("points", {
                    type: "geojson",
                    data: {
                        type: "FeatureCollection",
                        features: coordinateData.map((p) => ({
                            type: "Feature",
                            properties: { },
                            geometry: {
                                type: "Point",
                                coordinates: [p.lon, p.lat],
                            },
                        })),
                    },
                    cluster: true,
                    clusterRadius: 60,
                    clusterMaxZoom: 10,
                });

                /* =========================
                   Cluster-Kreise
                ========================= */
                map.addLayer({
                    id: "clusters",
                    type: "circle",
                    source: "points",
                    filter: ["has", "point_count"],
                    paint: {
                        "circle-color": palette.primary.main,
                        "circle-radius": [
                            "interpolate",
                            ["linear"],
                            ["get", "point_count"],
                            1, 10,
                            10, 20,
                            50, 30,
                            100, 40,
                        ],
                        "circle-opacity": 0.8,
                        "circle-stroke-width": 2,
                        "circle-stroke-color": "#fff",
                    },
                });

                /* =========================
                   Cluster-Zahlen
                ========================= */
                map.addLayer({
                    id: "cluster-count",
                    type: "symbol",
                    source: "points",
                    filter: ["has", "point_count"],
                    layout: {
                        "text-field": "{point_count_abbreviated}",
                        "text-font": ["Open Sans Semibold"],
                        "text-size": 14,
                    },
                    paint: {
                        "text-color": "#ffffff",
                    },
                });

                /* =========================
                   Einzelpunkte
                ========================= */
                map.addLayer({
                    id: "unclustered-point",
                    type: "circle",
                    source: "points",
                    filter: ["!", ["has", "point_count"]],
                    paint: {
                        "circle-radius": 6,
                        "circle-color": palette.primary.main,
                        "circle-opacity": 0.9,
                        "circle-stroke-color": "#fff",
                        "circle-stroke-width": 2,
                    },
                });

                /* =========================
                   Hover Popup (Einzelpunkt)
                ========================= */
                map.on("mouseenter", "clusters", () => {
                    map.getCanvas().style.cursor = "pointer";
                });

                map.on("mouseleave", "clusters", () => {
                    map.getCanvas().style.cursor = "";
                });

                const pointPopup = new maplibregl.Popup({
                    closeButton: false,
                    closeOnClick: false,
                    offset: 10,
                });

                map.on("mouseenter", "unclustered-point", (e: any) => {
                    if (!e.features?.length) return;
                    map.getCanvas().style.cursor = "pointer";

                    const coords = e.features[0].geometry.coordinates;
                    pointPopup
                        .setLngLat(coords)
                        .setHTML(`<strong>Koordinaten</strong><br/>Lat: ${coords[1].toFixed(4)}<br/>Lon: ${coords[0].toFixed(4)}`)
                        .addTo(map);
                });

                map.on("mouseleave", "unclustered-point", () => {
                    map.getCanvas().style.cursor = "";
                    pointPopup.remove();
                });

                map.on("click", "unclustered-point", (e: any) => {
                    if (!e.features?.length) return;

                    const coords = e.features[0].geometry.coordinates;
                    const lat = coords[1].toFixed(6);
                    const lon = coords[0].toFixed(6);

                    // Popup anzeigen (optional)
                    pointPopup
                        .setLngLat(coords)
                        .setHTML(`<strong style="color: var(--mui-palette-success-main)">Koordinaten kopiert!</strong>`)
                        .addTo(map);

                    // Koordinaten in Zwischenablage kopieren
                    navigator.clipboard.writeText(`${lat},${lon}`)
                        .then(() => console.log("Koordinaten kopiert:", lat, lon))
                        .catch(err => console.error("Clipboard write failed:", err));
                });

                /* =========================
                   Klick auf Cluster → reinzoomen
                ========================= */
                map.on("click", "clusters", async (e: any) => {
                    const feature = e.features[0];
                    const clusterId = feature.properties.cluster_id;
                    const source = map.getSource("points") as maplibregl.GeoJSONSource;

                    try {
                        const zoom = await source.getClusterExpansionZoom(clusterId);
                        map.easeTo({
                            center: feature.geometry.coordinates,
                            zoom: zoom + 0.5,
                            duration: 500,
                        });
                    } catch (err) {
                        console.error("Cluster zoom error:", err);
                    }
                });
            }
        });

        return () => map.remove();
    }, [data, mode]);

    return <div className={`map-mode-${mode}`} ref={mapRef} style={{ width: "100%", height: "100%" }} />;
}
