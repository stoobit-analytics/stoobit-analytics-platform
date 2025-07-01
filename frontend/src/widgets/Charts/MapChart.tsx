import { useEffect, useRef, useState } from "react";
import { backendURL } from "../../utils/defaults";
import { authenticatedFetch } from "../../utils/authentication";
import { rainbowSurgePalette } from '@mui/x-charts/colorPalettes';
import { Event } from "../../models/Event"

import './mapstyling.css';
import { EventNote } from "@mui/icons-material";

declare const mapkit: any;

export default function MapChart({ events }: { events: Event[] }) {
    const mapRef = useRef<HTMLDivElement | null>(null);
    const [mapLoaded, setMapLoaded] = useState(false);

    useEffect(() => {
        const setupMapKit = async () => {
            if (!(window as any).initMapKitPromise) {
                (window as any).initMapKitPromise = new Promise<void>((resolve) => {
                    (window as any).initMapKit = () => resolve();
                });
            }

            if (!document.querySelector("#mapkit-script")) {
                const script = document.createElement("script");
                script.id = "mapkit-script";
                script.src = "https://cdn.apple-mapkit.com/mk/5.x.x/mapkit.core.js";
                script.crossOrigin = "anonymous";
                script.async = true;
                script.dataset.callback = "initMapKit";
                script.dataset.libraries = "map,annotations,services";
                document.head.appendChild(script);
            }

            await (window as any).initMapKitPromise;

            if (!mapkit || !mapkit.init) return;

            try {
                const res = await authenticatedFetch(backendURL + "/widgets/maps/token");
                const data = await res.json();

                if (!data.token) throw new Error("Token missing in response");

                mapkit.init({
                    authorizationCallback: (done: (token: string) => void) => done(data.token),
                });

                if (mapRef.current) {
                    const map = new mapkit.Map(mapRef.current, {
                        mapType: mapkit.Map.MapTypes.Standard,
                        showsPointsOfInterest: false
                    });

                    const palette = rainbowSurgePalette("light");

                    const factory = function (coordinate: any, options: any) {
                        const div = document.createElement("div"),
                            name = options.title,
                            parts = name.split(' ');

                        div.textContent = parts[0].charAt(0) + parts[1].charAt(0);
                        div.className = "circle-annotation";
                        div.style.backgroundColor = options.data.color;

                        return div;
                    };

                    events.forEach(function (event, index) {
                        const color = palette[index % palette.length];

                        const options = {
                            title: event.name,
                            data: {
                                role: event.id,
                                building: event.customProps,
                                color: color
                            },
                        };

                        const annotation = new mapkit.Annotation(
                            new mapkit.Coordinate(event.defaultProps.lat, event.defaultProps.lon), factory, options
                        );
                        map.addAnnotation(annotation);
                    });

                    // LOAD MAP
                    setMapLoaded(true);
                }
            } catch (error) {
                console.error("Failed to load MapKit token:", error);
            }
        };

        setupMapKit();

        return () => {
            if (mapRef.current) {
                mapRef.current.innerHTML = ""; // Clean up map DOM if needed
            }
        };
    }, []);

    return (
        <div
            id="map"
            ref={mapRef}
            style={{
                height: "100%",
                width: "100%",
                backgroundColor: mapLoaded ? "transparent" : "#eee"
            }}
        />
    );
}
