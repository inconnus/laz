import { useEffect, useRef, useState } from "react";
import maplibregl, { Map } from "maplibre-gl";
import { LidarControlReact, useLidarState } from "maplibre-gl-lidar/react";
import "maplibre-gl-lidar/style.css";
import "maplibre-gl/dist/maplibre-gl.css";

function App() {
    const mapContainer = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<Map | null>(null);
    const { state, setColorScheme, setPointSize } = useLidarState();

    useEffect(() => {
        if (!mapContainer.current) return;

        const mapInstance = new maplibregl.Map({
            container: mapContainer.current,
            style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
            center: [-122.4, 37.8],
            zoom: 12,
            pitch: 60,
            maxPitch: 85, // Allow higher pitch for better 3D viewing
        });

        mapInstance.on("load", () => setMap(mapInstance));

        return () => mapInstance.remove();
    }, []);

    return (
        <div style={{ width: "100%", height: "100vh" }}>
            <div ref={mapContainer} style={{ width: "100%", height: "100%" }} />
            {map && (
                <LidarControlReact
                    map={map}
                    title="LiDAR Viewer"
                    pointSize={state.pointSize}
                    colorScheme={state.colorScheme}
                    onLoad={(pc) => console.log("Loaded:", pc)}
                    defaultUrl="https://s3.amazonaws.com/hobu-lidar/autzen-classified.copc.laz"
                />
            )}
        </div>
    );
}