import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Marker } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet marker icon default paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom fire icon for hotspots
const fireIcon = L.divIcon({
  className: 'custom-fire-icon',
  html: `<div className="w-6 h-6 rounded-full bg-red-500/30 border-2 border-red-500 animate-ping absolute"></div>
         <div className="w-6 h-6 rounded-full bg-red-600 border border-white flex items-center justify-center text-xs shadow-lg shadow-red-500/50">🔥</div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

export default function MapDashboard({ gridData, hotspots, activePollutant, showHotspotsOnly, showWindVectors }) {
  // Center of India
  const center = [22.5937, 78.9629];
  const zoom = 5;

  const getMarkerColor = (point) => {
    if (activePollutant === 'aqi') return point.category_color || '#10B981';
    if (activePollutant === 'hcho') {
      return point.hcho > 8.0 ? '#EF4444' : point.hcho > 4.0 ? '#F59E0B' : '#06B6D4';
    }
    if (activePollutant === 'no2') {
      return point.no2 > 5.0 ? '#EF4444' : point.no2 > 2.5 ? '#F59E0B' : '#3B82F6';
    }
    return point.aod > 0.6 ? '#EF4444' : point.aod > 0.3 ? '#F59E0B' : '#10B981';
  };

  const getMarkerRadius = (point) => {
    if (activePollutant === 'aqi') return Math.max(6, Math.min(18, point.surface_aqi / 25));
    if (activePollutant === 'hcho') return Math.max(6, Math.min(18, point.hcho * 1.2));
    return 8;
  };

  return (
    <div className="w-full h-full relative rounded-xl overflow-hidden border border-dark-600 shadow-2xl">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="w-full h-full">
        {/* Dark Map Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> Earth Observation'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Render Spatial Grid Points */}
        {!showHotspotsOnly && gridData.map((point, idx) => (
          <CircleMarker
            key={idx}
            center={[point.lat, point.lon]}
            radius={getMarkerRadius(point)}
            pathOptions={{
              fillColor: getMarkerColor(point),
              fillOpacity: 0.6,
              color: getMarkerColor(point),
              weight: 1
            }}
          >
            <Popup>
              <div className="p-1 space-y-1 text-xs">
                <p className="font-bold text-slate-100 border-b border-dark-600 pb-1">
                  Location: {point.lat}° N, {point.lon}° E
                </p>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 pt-1">
                  <span className="text-slate-400">Predicted Surface AQI:</span>
                  <span className="font-semibold text-right" style={{ color: point.category_color }}>
                    {point.surface_aqi} ({point.aqi_category})
                  </span>
                  <span className="text-slate-400">Est. PM2.5:</span>
                  <span className="font-medium text-slate-200 text-right">{point.surface_pm25_est} µg/m³</span>
                  <span className="text-slate-400">HCHO Column:</span>
                  <span className="font-medium text-slate-200 text-right">{point.hcho} ×10⁻⁴ mol/m²</span>
                  <span className="text-slate-400">INSAT AOD:</span>
                  <span className="font-medium text-slate-200 text-right">{point.aod}</span>
                  <span className="text-slate-400">Fire Counts:</span>
                  <span className="font-medium text-red-400 text-right">{point.fire_count}</span>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Render Hotspots */}
        {hotspots.map((hs, idx) => (
          <Marker key={`hs-${idx}`} position={[hs.lat, hs.lon]} icon={fireIcon}>
            <Popup>
              <div className="p-1 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-red-400 font-bold border-b border-dark-600 pb-1">
                  <span>🔥 Stubble Burning Hotspot</span>
                </div>
                <p className="text-slate-300 font-medium">{hs.region}</p>
                <div className="pt-1 space-y-0.5">
                  <p><span className="text-slate-400">Fire Count:</span> <span className="font-bold text-red-400">{hs.fire_count}</span></p>
                  <p><span className="text-slate-400">HCHO Column:</span> <span className="font-bold text-amber-400">{hs.hcho_level}</span></p>
                  <p><span className="text-slate-400">Threat Level:</span> <span className="uppercase text-red-500 font-extrabold">{hs.intensity}</span></p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Legend Floating Glass Card */}
      <div className="absolute bottom-5 right-5 z-[1000] bg-dark-800/90 backdrop-blur-md border border-dark-600 p-3.5 rounded-xl text-xs space-y-2 shadow-xl">
        <p className="font-semibold text-slate-200 uppercase tracking-wider text-[10px]">AQI Category scale</p>
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { label: 'Good', color: '#10B981' },
            { label: 'Moderate', color: '#F59E0B' },
            { label: 'Poor', color: '#F97316' },
            { label: 'Severe', color: '#881337' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-1 bg-dark-900/60 px-2 py-1 rounded border border-dark-600/40">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
              <span className="text-[11px] text-slate-300">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
