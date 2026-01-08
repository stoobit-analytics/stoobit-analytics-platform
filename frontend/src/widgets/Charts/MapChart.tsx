import { useEffect, useRef, useState } from "react";
import { backendURL } from "../../utils/defaults";
import { authenticatedFetch } from "../../utils/authentication";
import { rainbowSurgePalette } from '@mui/x-charts/colorPalettes';
import { Event } from "../../models/Event"

import '../../styling/mapstyling.css';
import {WidgetDto} from "../../api/generated";

declare const mapkit: any;

export default function MapChart({ widget, events }: { widget: WidgetDto, events: Event[] }) {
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

                    map.removeAnnotations(map.annotations);

                    const factory = function (coordinate: any, options: any) {
                        const div = document.createElement("div")

                        div.className = "circle-annotation";
                        div.style.backgroundColor = options.data.color;

                        return div;
                    };

                    const palette = rainbowSurgePalette("light");

                    const uniqueTitles = Array.from(new Set(events.map(event => annotationTitle(widget, event))))
                        .sort((a, b) => a.localeCompare(b));

                    const titleColorMap = new Map<string, string>();
                    uniqueTitles.forEach((title, index) => {
                        titleColorMap.set(title, palette[index % palette.length]);
                    });
                    
                    events.forEach(event => {
                        let title = annotationTitle(widget, event);
                        const color = titleColorMap.get(title)!;

                        if (widget.breakdown !== "name") {
                            title += ` (${event.name})`
                        }

                        const options = {
                            title,
                            data: { color },
                        };

                        const annotation = new mapkit.Annotation(
                            new mapkit.Coordinate(event.defaultProps.lat, event.defaultProps.lon),
                            factory,
                            options
                        );

                        map.addAnnotation(annotation);
                    });

                    if (events.length > 0) {
                        const firstEvent = events[0];
                        const centerCoordinate = new mapkit.Coordinate(firstEvent.defaultProps.lat, firstEvent.defaultProps.lon);
                        map.setCenterAnimated(centerCoordinate);
                    }

                    setMapLoaded(true);
                }
            } catch (error) {
                console.error("Failed to load MapKit token:", error);
            }
        };

        setupMapKit();

        return () => {
            if (mapRef.current) {
                mapRef.current.innerHTML = "";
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

function annotationTitle(widget: WidgetDto, event: Event) {
    if (widget.breakdown === "name") {
        return event.name;
    } else if (widget.breakdown.startsWith("default")) {
        const key = widget.breakdown.slice("default".length);
        const value = event.defaultProps[key as keyof typeof event.defaultProps];

        return value
    } else if (widget.breakdown.startsWith("custom")) {
        const key = widget.breakdown.slice("custom".length);
        const value = event.customProps[key as keyof typeof event.customProps];

        return value
    }
}