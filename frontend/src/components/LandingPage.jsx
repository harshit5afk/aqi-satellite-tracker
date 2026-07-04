import React from 'react';
import { Satellite, Shield, Globe, BarChart3, Wind, Flame, ArrowRight, Cpu, Database, Check } from 'lucide-react';
import GlobeComponent from './GlobeComponent';

export default function LandingPage({ onLaunchPortal }) {
  const stats = [
    { label: "Geographic Resolution", value: "0.01° Grid (~1.1 km)", description: "High-precision satellite mapping grid across observations." },
    { label: "Ingestion Latency", value: "< 15 mins", description: "Automated pipeline for newly published TROPOMI orbits." },
    { label: "Model Validation", value: "89% R² Correlation", description: "Hybrid CNN-LSTM network correlated against ground stations." },
    { label: "Active Pollutants", value: "HCHO, NO2, AOD", description: "Comprehensive atmospheric chemical column monitoring." }
  ];

  const features = [
    {
      icon: <Satellite className="w-6 h-6 text-cyan-400" />,
      title: "Sentinel-5P TROPOMI Ingestion",
      description: "Direct tracking of tropospheric Formaldehyde (HCHO) and Nitrogen Dioxide (NO2) column densities, serving as precursors to ozone and secondary PM2.5."
    },
    {
      icon: <Flame className="w-6 h-6 text-rose-500" />,
      title: "INSAT-3D Thermal Fire Hotspots",
      description: "Real-time identification of agricultural stubble burning and industrial thermal cells, showing fire intensity and geographic density."
    },
    {
      icon: <Cpu className="w-6 h-6 text-emerald-400" />,
      title: "CNN-LSTM Ground Estimation",
      description: "Proprietary deep learning model translating satellite vertical column densities to ground-level PM2.5 and AQI estimates using local weather variables."
    },
    {
      icon: <Wind className="w-6 h-6 text-cyan-400" />,
      title: "Atmospheric Dispersion & Wind",
      description: "Integration of wind vectors showing direction and speed, enabling prediction of downwind pollution dispersion from active hotspot sources."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />,
      title: "CPCB Station Correlation",
      description: "Continuous validation of satellite estimations against ground-level Central Pollution Control Board monitoring stations for self-correcting drift."
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-400" />,
      title: "Secure Policy Dashboard",
      description: "Custom control panel designed for environmental protection agencies to observe, record, and output local compliance data reports."
    }
  ];

  return (
    <div className="min-h-screen w-screen bg-[#0B0F19] text-slate-100 flex flex-col relative overflow-x-hidden font-sans">
      {/* Background Grids & Ambient Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370f_1px,transparent_1px),linear-gradient(to_bottom,#1f29370f_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-indigo-950/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Slow Moving Real Globe in Background */}
      <div className="absolute right-[2%] top-[5%] w-[550px] h-[550px] pointer-events-none z-[1] hidden lg:block">
        <GlobeComponent />
      </div>

      {/* Header Navigation */}
      <header className="h-20 border-b border-dark-700/40 bg-dark-900/40 backdrop-blur-md px-6 lg:px-12 flex items-center justify-between z-20 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-cyan-500 to-emerald-500 rounded-xl shadow-md shadow-cyan-500/20">
            <Satellite className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-cyan-400 text-lg tracking-tight">
              Sentinel AQI
            </span>
            <span className="hidden sm:inline-block text-[10px] text-slate-400 ml-2 border-l border-dark-600 pl-2">Earth Observation Portal</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-dark-800/80 rounded-full border border-dark-700 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-400">TROPOMI Pipeline Active</span>
          </div>
          <button 
            onClick={onLaunchPortal}
            className="px-4 py-2 bg-dark-800 hover:bg-dark-700 text-slate-200 border border-dark-600 rounded-xl text-xs font-semibold tracking-wide transition-all hover:border-cyan-500/50"
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 lg:px-12 pt-20 pb-16 flex flex-col items-center text-center max-w-5xl mx-auto flex-1 justify-center">
        {/* System Active Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-cyan-950/40 to-emerald-950/40 border border-cyan-500/30 rounded-full text-xs text-cyan-300 font-medium mb-6 animate-pulse-slow">
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>Sentinel-5P & INSAT-3D Multi-Sensor Integration</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-cyan-300 tracking-tight leading-[1.1] mb-6">
          Satellite-Driven Air Quality <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300">Estimation & Hotspot Tracking</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-3xl mb-10 leading-relaxed">
          Estimate ground-level PM2.5 and overall Air Quality Index using advanced neural networks mapping atmospheric Formaldehyde column densities and thermal fire counts in real-time.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md mb-16">
          <button 
            onClick={onLaunchPortal}
            className="flex-1 px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-dark-900 font-bold rounded-xl shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm"
          >
            Launch Live Tracker
            <ArrowRight className="w-4 h-4" />
          </button>
          <a 
            href="#features"
            className="flex-1 px-8 py-4 bg-dark-800/80 hover:bg-dark-700/80 text-slate-300 border border-dark-600 rounded-xl font-semibold hover:text-slate-100 active:scale-[0.98] transition-all flex items-center justify-center text-sm"
          >
            Explore Technology
          </a>
        </div>

        {/* Interactive Dashboard Preview Mockup */}
        <div className="w-full rounded-2xl border border-dark-600/60 bg-dark-800/20 p-2 backdrop-blur-sm shadow-2xl relative group overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent pointer-events-none z-10"></div>
          
          {/* Header Controls Mock */}
          <div className="flex items-center justify-between border-b border-dark-700/50 pb-2 px-3 mb-2 text-[10px] text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/30"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/30"></span>
            </div>
            <div className="bg-dark-900/60 border border-dark-700 rounded px-4 py-0.5 text-slate-400">
              map_dashboard_console.bin
            </div>
            <div>
              100% Scaled
            </div>
          </div>
          
          {/* Visual Canvas Mock */}
          <div className="bg-[#0B0F19]/90 border border-dark-700/40 rounded-xl h-64 sm:h-96 w-full relative overflow-hidden flex items-center justify-center">
            {/* Grid Pattern inside */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293707_1px,transparent_1px),linear-gradient(to_bottom,#1f293707_1px,transparent_1px)] bg-[size:16px_16px]"></div>
            
            {/* Mock Satellite Data Visualization (Aesthetics) */}
            <div className="absolute w-[80%] h-[80%] border border-cyan-500/10 rounded-full animate-pulse-slow"></div>
            <div className="absolute w-[50%] h-[50%] border border-emerald-500/10 rounded-full"></div>
            
            {/* Dynamic UI Floating Boxes */}
            <div className="absolute left-6 top-6 bg-dark-800/90 border border-dark-600/80 p-3 rounded-lg text-left hidden sm:block max-w-[180px] shadow-lg">
              <p className="text-[9px] uppercase font-bold text-slate-500">Target Station</p>
              <h4 className="text-[12px] font-bold text-slate-200">CPCB Delhi (ITO)</h4>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className="text-base font-extrabold text-cyan-400">385</span>
                <span className="text-[9px] text-slate-400">AQI</span>
              </div>
              <span className="inline-block text-[8px] bg-rose-950/50 border border-rose-800/30 text-rose-300 px-1.5 py-0.5 rounded mt-1.5 font-bold">
                SEVERE PLUME
              </span>
            </div>

            <div className="absolute right-6 bottom-6 bg-dark-800/90 border border-dark-600/80 p-3 rounded-lg text-left hidden sm:block max-w-[180px] shadow-lg">
              <p className="text-[9px] uppercase font-bold text-slate-500">Satellite Sensor</p>
              <h4 className="text-[12px] font-bold text-slate-200">TROPOMI Orbit S3</h4>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className="text-base font-extrabold text-emerald-400">8.9e15</span>
                <span className="text-[9px] text-slate-400">mol/cm²</span>
              </div>
              <span className="inline-block text-[8px] bg-emerald-950/50 border border-emerald-800/30 text-emerald-300 px-1.5 py-0.5 rounded mt-1.5 font-bold">
                HCHO COLUMN
              </span>
            </div>

            {/* Glowing Center */}
            <div className="z-10 flex flex-col items-center gap-3">
              <div className="p-4 bg-gradient-to-tr from-cyan-500/20 to-emerald-500/20 rounded-full border border-cyan-500/40 relative">
                <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur animate-pulse"></div>
                <Satellite className="w-8 h-8 text-cyan-400" />
              </div>
              <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Telemetry Stream Online</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-dark-700/30 bg-dark-800/20 py-16 px-6 lg:px-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-dark-800/40 border border-dark-700/40 p-6 rounded-2xl hover:border-dark-600 transition-colors">
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">{stat.label}</p>
                <p className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-cyan-400 mb-1">{stat.value}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 lg:px-12 relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-300">
            Engineered for Atmospheric Science
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-xl mx-auto">
            Combining orbital spectrometers, thermal radiometers, and spatial deep learning algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="bg-dark-800/30 border border-dark-700/40 p-6 rounded-2xl hover:border-dark-600 hover:bg-dark-800/50 transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <div className="p-3 bg-dark-900/60 border border-dark-700/60 rounded-xl w-fit mb-5">
                {feat.icon}
              </div>
              <h3 className="text-base font-bold text-slate-200 mb-2">{feat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed flex-1">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline How It Works Section */}
      <section className="py-20 border-t border-dark-700/30 bg-dark-800/10 px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-300 mb-16">
            Data Ingestion & Prediction Flow
          </h2>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-[17px] before:w-[2px] before:bg-dark-700 before:h-full">
            {/* Step 1 */}
            <div className="flex gap-6 relative">
              <div className="w-9 h-9 rounded-full bg-cyan-950 border-2 border-cyan-500 flex items-center justify-center text-xs font-bold text-cyan-300 z-10">
                1
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Satellite Sensor Overpass</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Sentinel-5P orbits daily capturing Solar Backscatter, measuring UV/Visible wavelengths. Radiance measurements are converted to tropospheric vertical columns.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-6 relative">
              <div className="w-9 h-9 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center text-xs font-bold text-emerald-300 z-10">
                2
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Ground station & meteorological alignment</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Wind vector speeds, temperature, boundary layer height, and humidity are aggregated with columns to frame coordinates for local grid spaces.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-6 relative">
              <div className="w-9 h-9 rounded-full bg-purple-950 border-2 border-purple-500 flex items-center justify-center text-xs font-bold text-purple-300 z-10">
                3
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Neural Net Estimation</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  The spatial CNN extracts chemical gradients, and the temporal LSTM learns historical patterns. The network yields a ground-level PM2.5 / AQI prediction.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-6 relative">
              <div className="w-9 h-9 rounded-full bg-teal-950 border-2 border-teal-500 flex items-center justify-center text-xs font-bold text-teal-300 z-10">
                4
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Agency Map Dashboard</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Results are plotted on the user console. Environmental scientists can query historical datasets, review correlations, and localize stubble combustion regions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-dark-700/30 bg-dark-950/40 py-12 px-6 lg:px-12 text-center text-xs text-slate-500 z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Satellite className="w-4 h-4 text-cyan-400" />
            <span className="font-semibold text-slate-400">Sentinel AQI Tracker</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Powered by ESA TROPOMI</span>
            <span>INSAT-3D Imager</span>
            <span>CPCB India Network</span>
          </div>
          <div>
            &copy; 2026 Sentinel AQI. Environmental observation systems.
          </div>
        </div>
      </footer>
    </div>
  );
}
