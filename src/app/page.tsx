'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const PARTICLE_COUNT = 60;

function useAnimatedCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function AnimatedParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '#0ea5e9' : '#8b5cf6',
    }));
    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });
      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(14,165,233,${0.08 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} />;
}

function GlowingShield() {
  return (
    <div className="relative w-64 h-64 mx-auto" style={{ animation: 'float 4s ease-in-out infinite' }}>
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20" style={{ animation: 'ripple 3s ease-out infinite' }} />
      <div className="absolute inset-4 rounded-full border border-blue-500/20" style={{ animation: 'ripple 3s ease-out infinite 1s' }} />
      {/* Shield SVG */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 100 120" className="w-40 h-40" style={{ filter: 'drop-shadow(0 0 20px #0ea5e9) drop-shadow(0 0 40px #8b5cf620)' }}>
          <defs>
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="innerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0a1628" />
              <stop offset="100%" stopColor="#0c1f3f" />
            </linearGradient>
          </defs>
          <path d="M50 5 L90 20 L90 55 C90 80 70 100 50 115 C30 100 10 80 10 55 L10 20 Z" fill="url(#shieldGrad)" opacity="0.9" />
          <path d="M50 12 L83 25 L83 55 C83 77 65 95 50 108 C35 95 17 77 17 55 L17 25 Z" fill="url(#innerGrad)" />
          {/* AI symbol */}
          <text x="50" y="62" textAnchor="middle" fill="#0ea5e9" fontSize="22" fontWeight="bold" fontFamily="monospace" style={{ filter: 'drop-shadow(0 0 8px #0ea5e9)' }}>AI</text>
          <circle cx="50" cy="40" r="12" fill="none" stroke="#0ea5e9" strokeWidth="1.5" opacity="0.6" />
          {/* Circuit lines */}
          <path d="M38 68 L62 68 M50 68 L50 78 M38 78 L62 78" stroke="#0ea5e9" strokeWidth="1" opacity="0.4" strokeLinecap="round" />
        </svg>
      </div>
      {/* Orbiting dots */}
      {[0, 120, 240].map((deg, i) => (
        <div key={i} className="absolute inset-0" style={{ animation: `radar-sweep ${3 + i}s linear infinite` }}>
          <div className="absolute top-0 left-1/2 w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1"
            style={{ background: i === 0 ? '#0ea5e9' : i === 1 ? '#8b5cf6' : '#06b6d4', boxShadow: `0 0 8px currentColor` }} />
        </div>
      ))}
    </div>
  );
}

const features = [
  {
    icon: '🧠',
    title: 'AI Correlation Engine',
    desc: 'Graph Neural Networks correlate customer, device, IP, and transaction signals in real-time',
    color: '#0ea5e9',
  },
  {
    icon: '🔍',
    title: 'Fraud Detection',
    desc: 'ML-powered behavioral analytics detect account takeover, impossible travel, and SIM-swap attacks',
    color: '#8b5cf6',
  },
  {
    icon: '🌍',
    title: 'Threat Intelligence',
    desc: 'Live global threat map with IOC correlation from 50+ threat intelligence feeds',
    color: '#06b6d4',
  },
  {
    icon: '⚛️',
    title: 'Quantum Risk Monitor',
    desc: 'Harvest-Now-Decrypt-Later detection with post-quantum cryptography migration guidance',
    color: '#10b981',
  },
  {
    icon: '⚡',
    title: 'Real-Time Telemetry',
    desc: 'Unified SIEM/XDR with firewall, endpoint, DNS, auth, and cloud event correlation',
    color: '#f97316',
  },
  {
    icon: '🤖',
    title: 'Explainable AI',
    desc: 'Every alert explained in plain English with confidence scores and recommended actions',
    color: '#a855f7',
  },
];

const techStack = [
  { name: 'Next.js 14', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Framer Motion', category: 'Animation' },
  { name: 'React Flow', category: 'Graph' },
  { name: 'Recharts', category: 'Charts' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'Python ML', category: 'AI/ML' },
  { name: 'Graph Neural Nets', category: 'AI/ML' },
  { name: 'LLM Integration', category: 'AI/ML' },
  { name: 'Quantum Risk Engine', category: 'Security' },
  { name: 'Behavioral Analytics', category: 'Security' },
];

const workflow = [
  { step: '01', title: 'Data Ingestion', desc: 'Collect telemetry from 50+ sources: firewall, endpoint, auth, DNS, cloud, SWIFT', icon: '📥' },
  { step: '02', title: 'AI Correlation', desc: 'Graph Neural Networks build entity relationships and detect attack chains', icon: '🧬' },
  { step: '03', title: 'Risk Scoring', desc: 'ML models assign real-time risk scores to transactions, users, and devices', icon: '📊' },
  { step: '04', title: 'Automated Response', desc: 'Playbooks automatically block threats, notify SOC, and create incident cases', icon: '⚡' },
  { step: '05', title: 'Explainability', desc: 'Every decision explained with evidence, confidence scores, and audit trail', icon: '🔍' },
  { step: '06', title: 'Compliance', desc: 'Automated reports for RBI, SEBI, PCI-DSS, ISO 27001 regulatory requirements', icon: '📋' },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const txCount = useAnimatedCounter(2847391);
  const threatCount = useAnimatedCounter(124567);
  const fraudSaved = useAnimatedCounter(248);
  const uptime = useAnimatedCounter(9998);

  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #020617 0%, #0a1628 50%, #020617 100%)' }}>
      {/* Animated background */}
      {mounted && <AnimatedParticles />}
      <div className="landing-grid absolute inset-0 pointer-events-none" style={{ zIndex: 1 }} />
      <div className="hero-gradient absolute inset-0 pointer-events-none" style={{ zIndex: 1 }} />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-cyan-500/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <div>
            <span className="text-white font-bold text-xl tracking-tight">Sentinel<span style={{ color: '#0ea5e9' }}>AI</span></span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
          <a href="#workflow" className="hover:text-cyan-400 transition-colors">How It Works</a>
          <a href="#tech" className="hover:text-cyan-400 transition-colors">Technology</a>
          <a href="#why" className="hover:text-cyan-400 transition-colors">Why SentinelAI</a>
        </div>
        <Link href="/login">
          <button className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', boxShadow: '0 0 20px rgba(14,165,233,0.3)' }}>
            Launch Dashboard →
          </button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 pt-20 pb-16 px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8 border"
          style={{ background: 'rgba(14,165,233,0.08)', borderColor: 'rgba(14,165,233,0.2)', color: '#0ea5e9' }}>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-glow" />
          🏆 Hackathon 2024 · Banking Cybersecurity Challenge
        </div>

        <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
          <span style={{ background: 'linear-gradient(135deg, #f1f5f9, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Defend What
          </span>
          <br />
          <span style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%', animation: 'gradient-shift 4s ease infinite' }}>
            Matters Most
          </span>
        </h1>

        <p className="text-xl text-slate-400 mb-4 max-w-2xl mx-auto font-medium">
          AI-Driven Correlation of Cybersecurity Telemetry & Transactional Behaviour
        </p>
        <p className="text-slate-500 mb-12 max-w-xl mx-auto">
          Enterprise-grade cybersecurity intelligence platform for Indian banking — powered by Graph Neural Networks, Behavioral Analytics, and Quantum Risk Detection.
        </p>

        <GlowingShield />

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/login">
            <button className="px-8 py-4 rounded-2xl text-white font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl flex items-center gap-3"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', boxShadow: '0 0 40px rgba(14,165,233,0.4)' }}>
              🚀 Launch Dashboard
            </button>
          </Link>
          <button className="px-8 py-4 rounded-2xl text-slate-300 font-semibold text-lg border border-slate-600/50 hover:border-cyan-500/50 transition-all hover:scale-105">
            📖 View Architecture
          </button>
        </div>

        {/* Live stats */}
        {mounted && (
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: 'Transactions Analyzed', value: txCount.toLocaleString(), suffix: '' },
              { label: 'Threats Blocked', value: threatCount.toLocaleString(), suffix: '' },
              { label: 'Crores Saved', value: `₹${fraudSaved}`, suffix: 'Cr+' },
              { label: 'Platform Uptime', value: (uptime / 100).toFixed(2), suffix: '%' },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-4 card-hover">
                <div className="text-2xl font-black mono" style={{ color: '#0ea5e9' }}>{stat.value}{stat.suffix}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">
              <span style={{ background: 'linear-gradient(135deg, #f1f5f9, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Enterprise Security
              </span>{' '}
              <span style={{ color: '#0ea5e9' }}>Capabilities</span>
            </h2>
            <p className="text-slate-400 text-lg">Built for the highest-stakes environments in Indian banking</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover border border-transparent"
                style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                <div className="mt-4 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="relative z-10 py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 text-white">How <span style={{ color: '#0ea5e9' }}>SentinelAI</span> Works</h2>
            <p className="text-slate-400">End-to-end intelligent threat detection and response pipeline</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflow.map((w, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover relative overflow-hidden">
                <div className="absolute top-3 right-4 text-5xl font-black opacity-5 text-blue-400">{w.step}</div>
                <div className="text-3xl mb-3">{w.icon}</div>
                <div className="text-xs font-mono text-cyan-500 mb-1">STEP {w.step}</div>
                <h3 className="text-white font-bold text-lg mb-2">{w.title}</h3>
                <p className="text-slate-400 text-sm">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture diagram */}
      <section className="relative z-10 py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-3xl p-8 border border-cyan-500/10">
            <h3 className="text-white font-bold text-xl mb-8 text-center">System Architecture</h3>
            <div className="grid grid-cols-3 gap-6">
              {[
                { layer: 'Data Sources', items: ['Banking Core', 'SWIFT/UPI', 'Mobile App', 'Web Portal', 'Internal Apps'], color: '#0ea5e9' },
                { layer: 'AI Engine', items: ['GNN Correlation', 'Behavior ML', 'Anomaly Detection', 'Risk Scoring', 'LLM Explainer'], color: '#8b5cf6' },
                { layer: 'Response', items: ['Block Transaction', 'Alert SOC', 'Auto-Remediate', 'Case Creation', 'Compliance Report'], color: '#10b981' },
              ].map((col, i) => (
                <div key={i} className="text-center">
                  <div className="text-sm font-bold mb-4 px-3 py-1.5 rounded-lg inline-block"
                    style={{ background: `${col.color}15`, color: col.color, border: `1px solid ${col.color}30` }}>
                    {col.layer}
                  </div>
                  <div className="space-y-2">
                    {col.items.map((item, j) => (
                      <div key={j} className="text-xs text-slate-400 py-2 px-3 rounded-lg border"
                        style={{ borderColor: `${col.color}20`, background: `${col.color}05` }}>
                        {item}
                      </div>
                    ))}
                  </div>
                  {i < 2 && (
                    <div className="absolute" style={{ top: '50%', right: '-16px', transform: 'translateY(-50%)' }}>
                      <span className="text-cyan-500 text-xl">→</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech" className="relative z-10 py-24 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-4 text-white">Technology <span style={{ color: '#0ea5e9' }}>Stack</span></h2>
          <p className="text-slate-400 mb-12">Built with production-grade technologies</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((t, i) => (
              <span key={i} className="px-4 py-2 rounded-xl text-sm font-medium border"
                style={{
                  background: 'rgba(14,165,233,0.06)',
                  borderColor: 'rgba(14,165,233,0.2)',
                  color: '#94a3b8',
                }}>
                <span style={{ color: '#0ea5e9' }}>{t.category}</span> · {t.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why innovative */}
      <section id="why" className="relative z-10 py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-10 border border-purple-500/10">
            <h2 className="text-3xl font-black text-white mb-6 text-center">
              Why <span style={{ color: '#8b5cf6' }}>SentinelAI</span> is Innovative
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'First in India: Quantum Risk for Banking', desc: 'Dedicated HNDL (Harvest Now Decrypt Later) detection for banking-grade cryptographic threat assessment' },
                { title: 'GNN-Powered Correlation', desc: 'Graph Neural Networks correlate customer-transaction-device-IP entities unlike traditional rule-based SIEM' },
                { title: 'Explainable AI (XAI)', desc: 'Every single alert explained in plain language — no black boxes. SOC analysts understand why AI flagged it' },
                { title: 'Banking-First Design', desc: 'Purpose-built for RBI/SEBI regulated environments with SWIFT, UPI, and NEFT transaction monitoring' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}>
                    <span className="text-purple-400 text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24 px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl font-black mb-6">
            <span style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Ready to Defend?
            </span>
          </h2>
          <p className="text-slate-400 mb-10 text-lg">Experience enterprise-grade AI cybersecurity in your browser</p>
          <Link href="/dashboard">
            <button className="px-10 py-5 rounded-2xl text-white font-bold text-xl transition-all hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', boxShadow: '0 0 60px rgba(14,165,233,0.4)' }}>
              🛡️ Launch SentinelAI Dashboard
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-8 border-t border-slate-800/50 text-center text-slate-600 text-sm">
        <p>SentinelAI · AI-Driven Cybersecurity for Indian Banking · Hackathon 2024</p>
      </footer>
    </div>
  );
}
