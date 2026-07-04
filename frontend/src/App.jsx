import React, { useState, useEffect } from 'react';
import ControlSidebar from './components/ControlSidebar';
import MapDashboard from './components/MapDashboard';
import AnalyticsPanel from './components/AnalyticsPanel';
import LoginSignup from './components/LoginSignup';
import LandingPage from './components/LandingPage';
import { Activity, Satellite, ShieldCheck, RefreshCw, LogOut, User } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('landing');
  const [selectedDate, setSelectedDate] = useState('2026-11-01');
  const [activePollutant, setActivePollutant] = useState('aqi');
  const [showHotspotsOnly, setShowHotspotsOnly] = useState(false);
  const [showWindVectors, setShowWindVectors] = useState(true);
  
  const [gridData, setGridData] = useState([]);
  const [hotspots, setHotspots] = useState([]);
  const [correlationData, setCorrelationData] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('aqi_current_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('aqi_current_user');
    setUser(null);
    setCurrentView('landing');
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const resGrid = await fetch(`http://localhost:8000/api/aqi-grid?date=${selectedDate}`);
      const dataGrid = await resGrid.json();
      
      setGridData(dataGrid.grid || []);
      setHotspots(dataGrid.hotspots || []);
      setSummary({ hotspot_count: dataGrid.hotspot_count });

      const resCorr = await fetch(`http://localhost:8000/api/correlations?date=${selectedDate}`);
      const dataCorr = await resCorr.json();
      setCorrelationData(dataCorr);
    } catch (err) {
      console.warn("Backend API offline. Utilizing fallback client simulation data.", err);
      // Fallback synthetic grid generation
      const mockPoints = [];
      const mockHotspots = [];
      for (let lat = 12; lat <= 32; lat += 2.5) {
        for (let lon = 70; lon <= 90; lon += 2.5) {
          const isStubble = (lat >= 29 && lat <= 31 && lon >= 74 && lon <= 77);
          const hcho = isStubble ? 9.2 : 2.1;
          const fire = isStubble ? 185 : 5;
          const aqi = isStubble ? 385 : 120;
          
          const pt = {
            lat, lon,
            hcho,
            no2: isStubble ? 4.5 : 1.8,
            aod: isStubble ? 0.85 : 0.25,
            fire_count: fire,
            wind_speed: 4.2,
            surface_aqi: aqi,
            surface_pm25_est: aqi * 0.7,
            aqi_category: aqi > 300 ? "Severe" : aqi > 200 ? "Poor" : "Satisfactory",
            category_color: aqi > 300 ? "#881337" : aqi > 200 ? "#F97316" : "#10B981"
          };
          mockPoints.push(pt);
          if (isStubble) {
            mockHotspots.push({
              lat, lon,
              region: "Punjab/Haryana Stubble Zone",
              fire_count: fire,
              hcho_level: hcho,
              intensity: "CRITICAL"
            });
          }
        }
      }
      setGridData(mockPoints);
      setHotspots(mockHotspots);
      setSummary({ hotspot_count: mockHotspots.length });
      setCorrelationData({
        metrics: { r2_score: 0.89, rmse_pm25: 14.2 },
        comparison_data: [
          { station: "CPCB Delhi", ground_aqi: 385, satellite_aqi_pred: 372, hcho_column: 6.8, fire_count: 180 },
          { station: "CPCB Chandigarh", ground_aqi: 290, satellite_aqi_pred: 298, hcho_column: 8.2, fire_count: 240 },
          { station: "CPCB Ludhiana", ground_aqi: 310, satellite_aqi_pred: 325, hcho_column: 9.5, fire_count: 310 },
          { station: "CPCB Lucknow", ground_aqi: 265, satellite_aqi_pred: 250, hcho_column: 4.5, fire_count: 85 }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [selectedDate, user]);

  // If user is not logged in, show LandingPage or Login/Signup flow
  if (!user) {
    if (currentView === 'landing') {
      return <LandingPage onLaunchPortal={() => setCurrentView('login')} />;
    }
    return (
      <LoginSignup 
        onLoginSuccess={(u) => setUser(u)} 
        onBackToHome={() => setCurrentView('landing')} 
      />
    );
  }

  return (
    <div className="flex flex-col h-screen w-screen bg-dark-900 overflow-hidden">
      {/* Top Navigation Header */}
      <header className="h-16 bg-dark-800/90 backdrop-blur-md border-b border-dark-600 px-6 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-cyan-500 to-emerald-500 rounded-xl shadow-lg shadow-cyan-500/20">
            <Satellite className="w-5 h-5 text-slate-900 font-bold" />
          </div>
          <div>
            <h1 className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-cyan-400 text-lg tracking-tight">
              Surface AQI & HCHO Hotspot Tracker
            </h1>
            <p className="text-[11px] text-slate-400">Sentinel-5P TROPOMI & INSAT-3D Earth Observation System</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-dark-900/80 rounded-full border border-dark-600 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-300 font-medium">CNN-LSTM Live Inference</span>
          </div>

          <button 
            onClick={fetchData}
            className="p-2 bg-dark-700/50 hover:bg-dark-600 rounded-lg border border-dark-600 text-slate-300 transition-colors"
            title="Refresh Satellite Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          {/* Logged in User Profile & Logout */}
          <div className="flex items-center gap-3 border-l border-dark-600 pl-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-semibold text-slate-200">{user.fullName}</span>
              <span className="text-[9px] text-slate-400">{user.email}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 bg-rose-950/20 hover:bg-rose-900/40 rounded-lg border border-rose-800/30 text-rose-300 transition-colors flex items-center gap-1"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-xs hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        <ControlSidebar 
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          activePollutant={activePollutant}
          setActivePollutant={setActivePollutant}
          showHotspotsOnly={showHotspotsOnly}
          setShowHotspotsOnly={setShowHotspotsOnly}
          showWindVectors={showWindVectors}
          setShowWindVectors={setShowWindVectors}
          summary={summary}
        />

        <main className="flex-1 p-4 lg:p-6 overflow-y-auto space-y-6 flex flex-col">
          {/* Map Container View */}
          <div className="h-[520px] w-full shrink-0">
            <MapDashboard 
              gridData={gridData}
              hotspots={hotspots}
              activePollutant={activePollutant}
              showHotspotsOnly={showHotspotsOnly}
              showWindVectors={showWindVectors}
            />
          </div>

          {/* Analytics Validation Panel */}
          <AnalyticsPanel correlationData={correlationData} />
        </main>
      </div>
    </div>
  );
}

