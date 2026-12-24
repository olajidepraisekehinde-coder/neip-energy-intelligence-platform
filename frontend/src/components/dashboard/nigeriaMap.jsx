import { useEffect, useState } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";

import { getMap } from "../../services/api";
import "leaflet/dist/leaflet.css";
import SectionLoader from "../../loading/sectionLoader";

function MapResize() {
    const map = useMap();

    useEffect(() => {
        setTimeout(() => map.invalidateSize(), 200);
    }, [map]);

    return null;
}

function getAccessColor(value) {
    if (value >= 70) return "#047857";
    if (value >= 50) return "#10b981";
    if (value >= 30) return "#a3e635";
    return "#f59e0b";
}

export default function NigeriaMap() {
    const [mapData, setMapData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMap = async () => {
            try {
                const response = await getMap();

                if (!response.success) {
                    throw new Error("Unable to load Nigeria map data.");
                }

                setMapData(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMap();
    }, []);

    const geoJsonStyle = (feature) => {
        const access = Number(feature.properties.electricityAccessPct);

        return {
            fillColor: getAccessColor(access),
            weight: 1,
            opacity: 1,
            color: "#ffffff",
            fillOpacity: 0.8
        };
    };

    const onEachState = (feature, layer) => {
        const properties = feature.properties;

        const access = Number(properties.electricityAccessPct);

        layer.bindTooltip(
            `<strong>${properties.stateName}</strong><br/>
        Electricity Access: ${access.toFixed(1)}%`
        );

        layer.on({
            mouseover: (event) => {
                event.target.setStyle({
                    weight: 3,
                    color: "#0f172a",
                    fillOpacity: 1
                });
            },

            mouseout: (event) => {
                event.target.setStyle({
                    ...geoJsonStyle(feature)
                });
            }
        });
    };

    if (loading) {
        return <SectionLoader type="map" />;
    }

    if (error) {
        return (
            <div className="rounded-xl bg-red-50 p-5 text-sm text-red-600">
                {error}
            </div>
        );
    }

    return (
        <div className="mt-10 lg:mt-16 bg-white overflow-hidden rounded-2xl border border-slate-200">
            <div className="border-b border-slate-100 p-5 space-y-6">
                <h2 className="pt-5 font-bold uppercase text-3xl font-serif text-slate-900">
                    Electricity Access Across Nigeria
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    State-level distribution of electricity access.
                </p>
            </div>

            <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200">
                <MapContainer
                    center={[9.082, 8.6753]}
                    zoom={5.5}
                    scrollWheelZoom={false}
                    className="h-[300px] w-full rounded-xl sm:h-[380px] lg:h-[450px]"
                    style={{ width: "100%" }}>
                    <MapResize />

                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        className="dark-map-tiles"
                    />

                    <GeoJSON
                        key={JSON.stringify(mapData)}
                        data={mapData}
                        style={geoJsonStyle}
                        onEachFeature={onEachState}
                    />
                </MapContainer>
            </div>

            <div className="flex flex-wrap text-center items-center gap-5 border-t border-slate-100 px-5 py-4">
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <span className="text-xs font-semibold text-slate-600">
                        Electricity Access
                    </span>

                    {[
                        { label: "Below 30%", color: "#f59e0b" },
                        { label: "30–49%", color: "#a3e635" },
                        { label: "50–69%", color: "#10b981" },
                        { label: "70% and above", color: "#047857" }
                    ].map((item) => (
                        <div key={item.label} className="flex items-center gap-2">
                            <span
                                className="h-3 w-3 shrink-0 rounded-sm"
                                style={{ backgroundColor: item.color }}
                            />

                            <span className="text-xs text-slate-600">
                                {item.label}
                            </span>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
}

