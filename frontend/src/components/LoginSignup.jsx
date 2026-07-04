import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, CheckCircle, Satellite, ArrowLeft } from 'lucide-react';

export default function LoginSignup({ onLoginSuccess, onBackToHome }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Validate Email Format
  const isValidEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleAction = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Simulate Network/Processing latency (from flowchart: checking credentials/account creation)
    setTimeout(() => {
      if (isLogin) {
        // --- LOGIN FLOW ---
        if (!email || !password) {
          setError("Please enter both email and password.");
          setLoading(false);
          return;
        }

        // Get users list from localStorage
        const users = JSON.parse(localStorage.getItem('aqi_users') || '[]');
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!user || user.password !== password) {
          setError("Invalid credentials! Please try again.");
          setLoading(false);
          return;
        }

        // Success Login
        setSuccess("Success! Logging you in...");
        setTimeout(() => {
          localStorage.setItem('aqi_current_user', JSON.stringify(user));
          onLoginSuccess(user);
        }, 800);

      } else {
        // --- SIGN UP FLOW ---
        if (!fullName || !email || !password) {
          setError("All fields are required.");
          setLoading(false);
          return;
        }

        if (!isValidEmail(email)) {
          setError("Please enter a valid email address.");
          setLoading(false);
          return;
        }

        if (password.length < 6) {
          setError("Password must be at least 6 characters long.");
          setLoading(false);
          return;
        }

        const users = JSON.parse(localStorage.getItem('aqi_users') || '[]');
        const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

        if (userExists) {
          setError("An account with this email already exists.");
          setLoading(false);
          return;
        }

        // Create and save account
        const newUser = { fullName, email, password };
        users.push(newUser);
        localStorage.setItem('aqi_users', JSON.stringify(users));

        setSuccess("Account created successfully!");
        setTimeout(() => {
          localStorage.setItem('aqi_current_user', JSON.stringify(newUser));
          onLoginSuccess(newUser);
        }, 800);
      }
    }, 1000);
  };

  return (
    <div className="min-screen w-screen h-screen flex items-center justify-center bg-[#0B0F19] relative overflow-hidden font-sans">
      {/* Back to Home Button */}
      {onBackToHome && (
        <button
          onClick={onBackToHome}
          className="absolute top-6 left-6 z-20 flex items-center gap-2 px-3.5 py-2 bg-dark-800/85 hover:bg-dark-700 text-slate-300 border border-dark-600 rounded-xl text-xs font-semibold tracking-wide transition-all hover:border-cyan-500/40"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>
      )}
      {/* Space Theme Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-900/15 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md p-8 mx-4 bg-dark-800/80 backdrop-blur-xl border border-dark-600/50 rounded-2xl shadow-2xl shadow-cyan-900/20">
        
        {/* Logo / Branding */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-gradient-to-tr from-cyan-500 to-emerald-500 rounded-2xl shadow-lg shadow-cyan-500/25 mb-4 animate-pulse-slow">
            <Satellite className="w-8 h-8 text-dark-900 font-bold" />
          </div>
          <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-cyan-400 tracking-tight">
            AQI Sentinels Portal
          </h2>
          <p className="text-xs text-slate-400 mt-1">Satellite Air Quality Observation & Prediction System</p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-dark-900/60 p-1 rounded-xl border border-dark-600 mb-6">
          <button
            onClick={() => { setIsLogin(true); setError(''); setSuccess(''); }}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-300 ${
              isLogin ? 'bg-cyan-500 text-dark-900 shadow-md shadow-cyan-500/10' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); setSuccess(''); }}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-300 ${
              !isLogin ? 'bg-cyan-500 text-dark-900 shadow-md shadow-cyan-500/10' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error / Success Alerts */}
        {error && (
          <div className="flex items-center gap-2 p-3 mb-4 bg-rose-950/40 border border-rose-800/40 rounded-xl text-rose-300 text-xs animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 p-3 mb-4 bg-emerald-950/40 border border-emerald-800/40 rounded-xl text-emerald-300 text-xs">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{success}</span>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleAction} className="space-y-4">
          
          {/* Full Name (Sign Up only) */}
          {!isLogin && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-dark-900/60 border border-dark-600 hover:border-dark-700 focus:border-cyan-500 focus:outline-none rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 transition-all duration-300"
                  required
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark-900/60 border border-dark-600 hover:border-dark-700 focus:border-cyan-500 focus:outline-none rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 transition-all duration-300"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-dark-900/60 border border-dark-600 hover:border-dark-700 focus:border-cyan-500 focus:outline-none rounded-xl py-2.5 pl-10 pr-10 text-sm text-slate-200 transition-all duration-300"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-dark-900 font-bold text-sm py-3 rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-dark-900" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </span>
            ) : (
              isLogin ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>

        {/* Demo Credentials Info */}
        {isLogin && (
          <div className="mt-6 pt-4 border-t border-dark-600/30 text-center">
            <p className="text-[10px] text-slate-500">
              First time? Switch to <strong>Sign Up</strong> to create a new local account.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
