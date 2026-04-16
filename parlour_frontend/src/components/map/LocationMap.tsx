import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

interface Props {
    lat: number;
    lng: number;
    title?: string;
}

const markerIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

function ZoomControls() {
    const map = useMap();

    return (
        <div className="absolute top-6 right-6 z-[1000] flex flex-col gap-2">
            <button
                onClick={() => map.zoomIn()}
                className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition"
            >
                <span className="material-symbols-outlined">add</span>
            </button>

            <button
                onClick={() => map.zoomOut()}
                className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition"
            >
                <span className="material-symbols-outlined">remove</span>
            </button>
        </div>
    );
}

export default function LocationMap({ lat, lng, title }: Props) {
    return (
        <div className="relative group h-125 lg:h-auto min-h-100">
            <div className="absolute inset-0 bg-surface-container rounded-lg overflow-hidden border border-outline-variant/15">

                <MapContainer
                    center={[lat, lng]}
                    zoom={15}
                    scrollWheelZoom={true}
                    className="h-full w-full rounded-lg"
                >
                    <TileLayer
                        attribution="&copy; OpenStreetMap"
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <Marker position={[lat, lng]} icon={markerIcon}>
                        <Popup>
                            <strong>{title}</strong>
                            <br />
                            {lat}, {lng}
                        </Popup>
                    </Marker>

                    <ZoomControls />
                </MapContainer>

                {/* Bottom Coordinates Panel */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-xl p-4 rounded-xl shadow-lg border border-white/40 z-[1000]">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[10px] uppercase font-bold text-primary opacity-50">
                                Live Coordinates
                            </p>
                            <p className="text-xs font-mono text-on-surface">
                                {lat}°, {lng}°
                            </p>
                        </div>

                        <a
                            href={`https://www.google.com/maps?q=${lat},${lng}`}
                            target="_blank"
                            className="flex items-center gap-2 text-xs font-bold text-secondary"
                        >
                            <span className="material-symbols-outlined text-sm">
                                open_in_new
                            </span>
                            View in Maps
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

<div className="relative group h-125 lg:h-auto min-h-100">
    <div className="absolute inset-0 bg-surface-container rounded-lg overflow-hidden map-texture border border-outline-variant/15">
        <div className="absolute inset-0 opacity-40 mix-blend-multiply bg-center bg-cover" data-alt="stylized architectural map of Paris 8th arrondissement with soft warm beige tones and minimalist street lines" data-location="Paris" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCr77RakheXBL4NNNqsorkhsV4yDnROvlZv7pDuizT7lOwQAeqfYdaayvr05Uw_KSknLPMvUssA5ESaMz0mBYtJ_dag59Tw4ujWpDIXVLlLrzWCXQ0aprLTserwDhtOOstZpDY_Q1qC6hLCv5MkU2b7NlMZmflJ0OLccQWChbOPjmKLsSMUTtBBO02JgPnY8PDhTgfvDcTsEriXqCwm1SoSNYqf2gDm_6Xzs2v-YNuAtD_SBrloWBlOqlhBJKGrA0rvk8nTjRGMwNw')" }}>
        </div>
        <div className="absolute top-6 right-6 flex flex-col gap-2">
            <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <span className="material-symbols-outlined">add</span>
            </button>
            <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <span className="material-symbols-outlined">remove</span>
            </button>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="bg-primary text-white p-3 rounded-2xl rounded-bl-none shadow-xl transform -rotate-12 group-hover:rotate-0 transition-transform duration-500 mb-2">
                <p className="text-xs font-bold whitespace-nowrap">The Editorial Sanctuary</p>
            </div>
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-md">
                <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg"></div>
            </div>
        </div>
        <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-xl p-4 rounded-xl shadow-lg border border-white/40">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[10px] uppercase font-bold text-primary opacity-50 font-label">Live Coordinates</p>
                    <p className="text-xs font-mono text-on-surface">48.8722° N, 2.3126° E</p>
                </div>
                <button className="flex items-center gap-2 text-xs font-bold text-secondary">
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                    View in Maps
                </button>
            </div>
        </div>
    </div>
</div>