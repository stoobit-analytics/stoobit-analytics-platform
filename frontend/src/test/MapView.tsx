import { useEffect, useRef, useState } from "react";
import { widgetHeight } from "../pages/DashboardPage";

declare const mapkit: any;
export default function MapView() {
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
                script.dataset.token = "eyJraWQiOiJLQlBTWUg4OFdKIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzQ5MTM5MjkyLCJleHAiOjE3NDk3OTc5OTl9.8BobhkaM-tTJZPWAv6_6gjCtD18HnOT7WdhQQhdmEohdEtrvVa17_dU_pzyKExK3eEeH-0wknX6UzeieTXAGSg";
                script.dataset.callback = "initMapKit";
                script.dataset.libraries = "map,annotations";
                document.head.appendChild(script);
            }

            await (window as any).initMapKitPromise;

            if (!mapkit || !mapkit.init) return;

            mapkit.init({
                authorizationCallback: (done: (arg0: string) => any) => done("eyJraWQiOiJLQlBTWUg4OFdKIiwidHlwIjoiSldUIiwiYWxnIjoiRVMyNTYifQ.eyJpc3MiOiJYOFpETU05VjRVIiwiaWF0IjoxNzQ5MTM5MjkyLCJleHAiOjE3NDk3OTc5OTl9.8BobhkaM-tTJZPWAv6_6gjCtD18HnOT7WdhQQhdmEohdEtrvVa17_dU_pzyKExK3eEeH-0wknX6UzeieTXAGSg")
            });

            if (mapRef.current) {
                new mapkit.Map(mapRef.current);
                setMapLoaded(true);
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
