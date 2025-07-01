import { useEffect, useRef, useState } from "react";
import { backendURL } from "../../utils/defaults";
import { authenticatedFetch } from "../../utils/authentication";
import { rainbowSurgePalette } from '@mui/x-charts/colorPalettes';

import './mapstyling.css';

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
                    const map = new mapkit.Map(mapRef.current, {
                        mapType: mapkit.Map.MapTypes.Standard,
                        showsPointsOfInterest: false
                    });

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

                    const palette = rainbowSurgePalette("light");

                    const factory = function (coordinate: any, options: { title: any; color: string; }) {
                        const div = document.createElement("div"),
                            name = options.title,
                            parts = name.split(' ');

                        div.textContent = parts[0].charAt(0) + parts[1].charAt(0);
                        div.className = "circle-annotation";
                        div.style.backgroundColor = options.color; 

                        return div;
                    };

                    sanFranciscoLandmarks.forEach(function (person, index) {
                        const color = palette[index % palette.length];

                        const options = {
                            title: person.title,
                            data: { role: person.title, building: person.phone },
                            color: color 
                        };

                        const annotation = new mapkit.Annotation(person.coordinate, factory, options);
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
