import React from 'react';
import { Sliders, Calendar, Flame, CloudRain, ShieldAlert, Layers } from 'lucide-react';

export default function ControlSidebar({ 
  selectedDate, 
  setSelectedDate, 
  activePollutant, 
  setActivePollutant, 
  showHotspotsOnly, 
  setShowHotspotsOnly,
  showWindVectors,
  setShowWindVectors,
  summary
}) {
  return (
    <aside className="w-full lg:w-80 bg-dark-800/80 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-dark-600 p-5 flex flex-col gap-6 shrink-0">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-brand-cyan/10 text-brand-cyan rounded-xl border border-brand-cyan/20">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-bold text-slate-100 text-lg">Control Panel</h2>
          <p className="text-xs text-slate-400">Satellite Earth Observation</p>
        </div>
      </div>

      {/* Date Picker */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Calendar className="w-4 h-4 text-brand-cyan" /> Observation Date
        </label>
        <input 
          type="date" 
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="w-full bg-dark-900 border border-dark-600 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-brand-cyan transition-colors"
        />
        <p className="text-[11px] text-slate-400 italic">Try Nov 2026 for Stubble Burning Peak</p>
      </div>

      {/* Pollutant Layer Selector */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Sliders className="w-4 h-4 text-brand-emerald" /> Satellite Layer (Sentinel-5P / INSAT)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'aqi', label: 'Surface AQI (CNN-LSTM)' },
            { id: 'hcho', label: 'HCHO (Formaldehyde)' },
            { id: 'no2', label: 'NO2 Column' },
            { id: 'aod', label: 'INSAT-3D AOD' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePollutant(item.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border text-left transition-all ${
                activePollutant === item.id
                  ? 'bg-brand-cyan/20 border-brand-cyan text-brand-cyan shadow-lg shadow-brand-cyan/10'
                  : 'bg-dark-900/50 border-dark-600 text-slate-400 hover:text-slate-200 hover:border-slate-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Layer Toggles */}
      <div className="space-y-3 pt-2 border-t border-dark-600">
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Map Overlays</label>
        
        <label className="flex items-center justify-between p-3 bg-dark-900/40 rounded-xl border border-dark-600/50 cursor-pointer hover:border-dark-600">
          <div className="flex items-center gap-2.5">
            <Flame className="w-4 h-4 text-brand-fire" />
            <span className="text-xs font-medium text-slate-200">HCHO & Biomass Hotspots</span>
          </div>
          <input 
            type="checkbox" 
            checked={showHotspotsOnly} 
            onChange={(e) => setShowHotspotsOnly(e.target.checked)}
            className="w-4 h-4 accent-brand-fire rounded cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between p-3 bg-dark-900/40 rounded-xl border border-dark-600/50 cursor-pointer hover:border-dark-600">
          <div className="flex items-center gap-2.5">
            <CloudRain className="w-4 h-4 text-brand-cyan" />
            <span className="text-xs font-medium text-slate-200">ERA5 Wind Transport Vectors</span>
          </div>
          <input 
            type="checkbox" 
            checked={showWindVectors} 
            onChange={(e) => setShowWindVectors(e.target.checked)}
            className="w-4 h-4 accent-brand-cyan rounded cursor-pointer"
          />
        </label>
      </div>

      {/* Quick Summary Stats */}
      <div className="mt-auto bg-gradient-to-br from-dark-900 to-dark-800 p-4 rounded-xl border border-dark-600 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-amber-400" /> Critical Hotspots
          </span>
          <span className="text-sm font-bold text-amber-400">{summary?.hotspot_count || 0} Areas</span>
        </div>
        <div className="w-full bg-dark-700 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-amber-500 to-red-500 h-full transition-all duration-500" 
            style={{ width: `${Math.min(100, ((summary?.hotspot_count || 0) / 20) * 100)}%` }}
          ></div>
        </div>
        <p className="text-[10px] text-slate-400 leading-relaxed">
          Stubble burning emissions in Punjab/Haryana generate atmospheric HCHO precursors that drift South-East towards Delhi NCR.
        </p>
      </div>
    </aside>
  );
}
