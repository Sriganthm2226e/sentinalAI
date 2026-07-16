'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Lock, Mail, AlertTriangle, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    setTimeout(() => {
      // Accepting both gmail.com and gmai.com due to potential typings/typos
      if (
        (cleanEmail === 'sriganthm2006@gmail.com' || cleanEmail === 'sriganthm2006@gmai.com') && 
        cleanPassword === 'sriganth-m9@2006'
      ) {
        router.push('/dashboard');
      } else {
        setError('Invalid credentials or unauthorized access attempt blocked.');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #020617 0%, #0a1628 50%, #020617 100%)' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none" style={{ 
        backgroundImage: 'radial-gradient(ellipse at top, rgba(14, 165, 233, 0.15) 0%, transparent 60%)',
        zIndex: 0 
      }} />
      <div className="landing-grid absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} />
      
      {/* Orbiting particles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-cyan-500/10 pointer-events-none" style={{ animation: 'radar-sweep 20s linear infinite' }}>
        <div className="absolute top-0 left-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_#06b6d4] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-purple-500/10 pointer-events-none" style={{ animation: 'radar-sweep 30s linear reverse infinite' }}>
        <div className="absolute top-1/2 left-0 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_15px_#a855f7] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative z-10 w-full max-w-md p-8 sm:p-10 rounded-[32px] glass-strong shadow-2xl backdrop-blur-3xl mx-4 animate-countUp">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', boxShadow: '0 0 30px rgba(14,165,233,0.4)' }}>
            <Shield size={28} className="text-white" />
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight mb-1.5">Sentinel<span className="text-cyan-400">AI</span></h2>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider text-center">Secure authentication gateway</p>
        </div>

        {/* Credentials Helper Hint */}
        <div className="mb-8 p-3 rounded-xl border border-cyan-500/10 bg-cyan-950/20 text-xs text-slate-400">
          <span className="font-bold text-cyan-400 block mb-1">🔑 Demo Credentials:</span>
          <div className="font-mono space-y-0.5">
            <div>Email: <span className="text-slate-200 select-all">sriganthm2006@gmail.com</span></div>
            <div>Pass: <span className="text-slate-200 select-all">sriganth-m9@2006</span></div>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-8 p-4 rounded-xl flex items-start gap-3 border border-red-500/30 bg-red-500/10 text-red-400 animate-countUp">
            <AlertTriangle size={18} className="shrink-0 mt-0.5 text-red-500" />
            <p className="text-sm font-medium leading-snug">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider pl-1">Email Address</label>
            <div className="relative flex items-center">
              <div className="absolute left-4 text-slate-400 z-10">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sriganthm2006@gmail.com"
                required
                style={{ paddingLeft: '3rem', paddingRight: '1rem' }}
                className="w-full bg-slate-950/60 border border-slate-800 hover:border-slate-700/80 focus:border-cyan-500 text-white rounded-xl py-3.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all placeholder:text-slate-600 text-sm font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider pl-1">Password</label>
            <div className="relative flex items-center">
              <div className="absolute left-4 text-slate-400 z-10">
                <Lock size={18} />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
                className="w-full bg-slate-950/60 border border-slate-800 hover:border-slate-700/80 focus:border-purple-500 text-white rounded-xl py-3.5 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-slate-600 text-sm font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none z-10"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 py-3.5 px-4 rounded-xl text-white font-bold transition-all flex items-center justify-center gap-2 relative overflow-hidden group disabled:opacity-70 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', boxShadow: '0 0 20px rgba(14,165,233,0.2)' }}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Authenticating...
              </span>
            ) : (
              <>
                <span className="relative z-10">Sign In to Dashboard</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[loading-bar_1.5s_ease-in-out_infinite]" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between text-[11px] text-slate-500 font-medium">
          <a href="#" className="hover:text-cyan-400 transition-colors">Forgot Password?</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Request Access</a>
        </div>
      </div>
    </div>
  );
}
