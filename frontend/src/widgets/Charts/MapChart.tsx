import { useEffect, useRef, useState } from "react";
import { backendURL } from "../../utils/defaults";
import { authenticatedFetch } from "../../utils/authentication";

import './styling.css';

declare const mapkit: any;

export default function MapChart() {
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
                    const map = new mapkit.Map(mapRef.current);

                    // Set initial region (optional)
                    map.region = new mapkit.CoordinateRegion(
                        new mapkit.Coordinate(37.7831, -122.4041),
                        new mapkit.CoordinateSpan(0.05, 0.05)
                    );

                    // Add annotation
                    const eventCoordinate = new mapkit.Coordinate(37.7831, -122.4041);
                    const eventAnnotation = new mapkit.MarkerAnnotation(eventCoordinate, {
                        color: "#4eabe9",
                        title: "Event",
                        glyphText: "\u{1F37F}" // Popcorn Emoji 🍿
                    });

                    map.showItems([eventAnnotation]);


                    // Liste
                    const sanFranciscoLandmarks = [
                        {
                            coordinate: new mapkit.Coordinate(37.7951315, -122.402986),
                            title: "Transamerica Pyramid",
                            phone: "+1-415-983-5420",
                            url: "http://www.transamericapyramidcenter.com/"
                        },
                        {
                            coordinate: new mapkit.Coordinate(37.7954201, -122.39352),
                            title: "Ferry Building",
                            phone: "+1 (415) 983-8030",
                            url: "http://www.ferrybuildingmarketplace.com"
                        },
                        {
                            coordinate: new mapkit.Coordinate(37.8083396, -122.415727),
                            title: "Fisherman's Wharf",
                            phone: "+1 (415) 673-3530", url: "http://visitfishermanswharf.com"
                        },
                        {
                            coordinate: new mapkit.Coordinate(37.8023553, -122.405742),
                            title: "Coit Tower",
                            phone: "+1 (415) 249-0995",
                            url: "http://sfrecpark.org/destination/telegraph-hill-pioneer-park/coit-tower/"
                        },
                        {
                            coordinate: new mapkit.Coordinate(37.7552305, -122.452624),
                            title: "Sutro Tower",
                            phone: "+1 (415) 681-8850",
                            url: "http://www.sutrotower.com"
                        },
                        {
                            coordinate: new mapkit.Coordinate(37.779267, -122.419269),
                            title: "City Hall",
                            phone: "+1 (415) 701-2311",
                            url: "http://sfgsa.org/index.aspx?page=1085"
                        },
                        {
                            coordinate: new mapkit.Coordinate(37.8184493, -122.478409),
                            title: "Golden Gate Bridge",
                            phone: "+1 (415) 921-5858",
                            url: "http://www.goldengatebridge.org"
                        }
                    ];

                    const offset = new DOMPoint(-148, -58);

                    // Annotation (key) to annotation's landmark data (value)
                    const annotationsToLandmark = new Map();

                    // Annotations use these functions to present custom callouts.
                    const landmarkAnnotationCallout = {

                        calloutElementForAnnotation: annotation => {
                            const landmark = annotationsToLandmark.get(annotation);

                            const div = document.createElement("div");
                            div.className = "landmark";

                            const title = div.appendChild(document.createElement("h1"));
                            title.textContent = landmark.title;

                            const section = div.appendChild(document.createElement("section"));

                            const phone = section.appendChild(document.createElement("p"));
                            phone.className = "phone";
                            phone.textContent = landmark.phone;

                            const link = section.appendChild(document.createElement("p"));
                            link.className = "homepage";

                            return div;
                        },

                        calloutAnchorOffsetForAnnotation: (annotation, element) => offset,

                        calloutAppearanceAnimationForAnnotation: annotation =>
                            ".4s cubic-bezier(0.4, 0, 0, 1.5) " +
                            "0s 1 normal scale-and-fadein"
                    };

                    for (const landmark of sanFranciscoLandmarks) {
                        const annotation = new mapkit.MarkerAnnotation(landmark.coordinate, {
                            callout: landmarkAnnotationCallout,
                            color: "#c969e0"
                        });

                        annotationsToLandmark.set(annotation, landmark);
                    }

                    map.showItems(Array.from(annotationsToLandmark.keys()));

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
