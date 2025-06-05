import { useEffect, useRef, useState } from "react";
import { backendURL } from "../../utils/defaults";
import { authenticatedFetch } from "../../utils/authentication";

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
                script.dataset.libraries = "map,annotations";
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
                    new mapkit.Map(mapRef.current);
                    setMapLoaded(true);
                }
            } catch (error) {
                console.error("Failed to load MapKit token:", error);
            }
        };

        const observer = new ResizeObserver(() => {
            if (mapRef.current && mapRef.current.offsetHeight > 0 && mapRef.current.offsetWidth > 0) {
                setupMapKit();
                observer.disconnect();
            }
        });

        if (mapRef.current) {
            observer.observe(mapRef.current);
        }

        return () => observer.disconnect();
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
