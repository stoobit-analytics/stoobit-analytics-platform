import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

import { Widget } from "../../models/Widget";
import theme from "../../theme";

interface MapChartProps {
    widget: Widget;
    data: Record<string, number>;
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

/* ---------- Coordinate Parsing ---------- */

function isDecimalPair(key: string): boolean {
    return /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(key);
}

function isGeoURI(key: string): boolean {
    return /^geo:-?\d+(\.\d+)?,-?\d+(\.\d+)?/.test(key);
}

function isDMS(key: string): boolean {
    return /[NS].*[EW]/i.test(key);
}

function dmsToDecimal(d: number, m: number, s: number, dir: string): number {
    let val = d + m / 60 + s / 3600;
    return dir === "S" || dir === "W" ? -val : val;
}

function parseDMS(input: string): number {
    const m = input.match(/(\d+)°\s*(\d+)′\s*([\d.]+)″\s*([NSEW])/i);
    if (!m) throw new Error("Invalid DMS");
    return dmsToDecimal(+m[1], +m[2], +m[3], m[4].toUpperCase());
}

function parseCoordinates(key: string): [number, number] | null {
    try {
        if (isGeoURI(key)) {
            const [, lat, lon] = key.match(/^geo:([^,]+),([^,]+)/)!;
            return [+lon, +lat];
        }

        if (isDecimalPair(key)) {
            const [a, b] = key.split(",").map(Number);
            return Math.abs(a) <= 90 ? [b, a] : [a, b];
        }

        if (isDMS(key)) {
            const parts = key.split(/\s+/);
            if (parts.length !== 2) return null;
            return [parseDMS(parts[1]), parseDMS(parts[0])];
        }

        return null;
    } catch {
        return null;
    }
}

/* ============================
   Component
============================ */
export default function MapChart({ widget, data }: MapChartProps) {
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
               Daten klassifizieren
            ============================ */

            const countryData: Record<string, number> = {};
            const points: { lon: number; lat: number; value: number }[] = [];

            Object.entries(data).forEach(([key, value]) => {
                const coords = parseCoordinates(key);
                coords
                    ? points.push({ lon: coords[0], lat: coords[1], value })
                    : (countryData[key] = value);
            });

            /* ============================
               CHOROPLETH
            ============================ */
            if (Object.keys(countryData).length) {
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
                            "fill-color": theme.palette.primary.main,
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
                            "line-color": theme.palette.divider,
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
            if (points.length) {
                map.addSource("points", {
                    type: "geojson",
                    data: {
                        type: "FeatureCollection",
                        features: points.map((p) => ({
                            type: "Feature",
                            properties: { value: p.value },
                            geometry: {
                                type: "Point",
                                coordinates: [p.lon, p.lat],
                            },
                        })),
                    },
                });

                const maxValue = Math.max(...points.map((p) => p.value));

                map.addLayer({
                    id: "points-circle",
                    type: "circle",
                    source: "points",
                    paint: {
                        "circle-radius": [
                            "interpolate",
                            ["linear"],
                            ["get", "value"],
                            0,
                            4,
                            maxValue,
                            10,
                        ],
                        "circle-color": theme.palette.primary.main,
                        "circle-opacity": 0.85,
                        "circle-stroke-color": "#fff",
                        "circle-stroke-width": 1,
                    },
                });

                const pointPopup = new maplibregl.Popup({
                    closeButton: false,
                    closeOnClick: false,
                });

                map.on("mouseenter", "points-circle", (e: any) => {
                    if (!e.features?.length) return;
                    const f = e.features[0];

                    map.getCanvas().style.cursor = "pointer";

                    pointPopup
                        .setLngLat(f.geometry.coordinates)
                        .setHTML(`${f.geometry.coordinates}: ${f.properties.value}`)
                        .addTo(map);
                });

                map.on("mouseleave", "points-circle", () => {
                    map.getCanvas().style.cursor = "";
                    pointPopup.remove();
                });
            }
        });

        return () => map.remove();
    }, [data]);

    return <div ref={mapRef} style={{ width: "100%", height: "100%" }} />;
}
