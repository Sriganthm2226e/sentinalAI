'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PolarRadiusAxis, Cell
} from 'recharts';

import {
  Shield, AlertTriangle, Activity, Lock, Globe, Cpu, Eye,
  FileText, Settings, Bell, Search, ChevronRight, X, Send, Mail,
  TrendingUp, TrendingDown, Zap, CheckCircle, Clock, BarChart2, Bot,
  Download, RefreshCw, ChevronDown, ChevronUp, Network, ShieldAlert,
  Radio, Menu, Home, ChevronLeft, Info, HelpCircle, Copy, ExternalLink,
  Play, Pause, Filter, SortAsc, MoreHorizontal, ArrowRight, Star,
  Wifi, WifiOff, Terminal, LogOut, User, Moon, Sun, Maximize2
} from 'lucide-react';

import {
  generateTransaction, generateTelemetryEvent, initialTransactions, initialTelemetry,
  fraudTrendData, geoAnomalyData, behaviorRadarData, attackVolumeData,
  incidents, securityScores, quantumRiskIndicators, cryptoAlgorithms,
  highRiskCustomers, aiResponses, attackOrigins,
  type Transaction, type TelemetryEvent
} from '@/data/mock';
import { formatCurrency, formatTime, formatRelativeTime, getRiskColor, getSeverityBg, getTelemetryIcon, getTelemetryLabel } from '@/lib/utils';

// ── Hooks ──────────────────────────────────────────────────────────────────
function useAnimatedCounter(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const prev = useRef(0);
  useEffect(() => {
    const from = prev.current;
    const diff = target - from;
    if (!diff) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(from + diff * ease));
      if (p < 1) requestAnimationFrame(tick);
      else prev.current = target;
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return count;
}

// ── Custom Tooltip ────────────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl px-3 py-2 border border-cyan-500/20 shadow-xl">
      <p className="text-xs font-semibold text-white mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs" style={{ color: p.color }}>{p.name}: <span className="font-bold">{p.value.toLocaleString()}</span></p>
      ))}
    </div>
  );
};

// ── Sidebar ────────────────────────────────────────────────────────────────
const navGroups = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: Home, badge: null, desc: 'Command center overview' },
    ]
  },
  {
    label: 'Threat Management',
    items: [
      { id: 'threat-intel', label: 'Threat Intelligence', icon: Globe, badge: '3 new', desc: 'Global attack map & IOCs' },
      { id: 'ai-engine', label: 'AI Correlation', icon: Network, badge: 'Live', desc: 'GNN entity graph engine' },
      { id: 'incidents', label: 'Incidents', icon: AlertTriangle, badge: '4', desc: 'Active security incidents' },
    ]
  },
  {
    label: 'Financial Security',
    items: [
      { id: 'fraud', label: 'Fraud Detection', icon: ShieldAlert, badge: '95', desc: 'ML fraud analytics' },
      { id: 'transactions', label: 'Transactions', icon: Activity, badge: 'Live', desc: 'Real-time monitor' },
    ]
  },
  {
    label: 'Infrastructure',
    items: [
      { id: 'telemetry', label: 'Cyber Telemetry', icon: Radio, badge: null, desc: 'SIEM/XDR feed' },
      { id: 'quantum', label: 'Quantum Risk', icon: Cpu, badge: '!', desc: 'Post-quantum assessment' },
    ]
  },
  {
    label: 'Administration',
    items: [
      { id: 'reports', label: 'Reports', icon: FileText, badge: null, desc: 'Compliance & exports' },
      { id: 'settings', label: 'Settings', icon: Settings, badge: null, desc: 'Platform configuration' },
    ]
  },
];

const badgeColors: Record<string, string> = {
  'Live': 'bg-green-500/20 text-green-400 border-green-500/30',
  '!': 'bg-red-500/20 text-red-400 border-red-500/30',
  '3 new': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  '4': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  '95': 'bg-red-500/20 text-red-400 border-red-500/30',
};

function Sidebar({ active, onSelect, collapsed, onToggle }: {
  active: string; onSelect: (id: string) => void;
  collapsed: boolean; onToggle: () => void;
}) {
  return (
    <aside className={`flex-shrink-0 h-screen sticky top-0 flex flex-col glass-strong border-r border-slate-800/60 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 h-14 border-b border-slate-800/60 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
          style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', boxShadow: '0 0 20px rgba(14,165,233,0.3)' }}>
          <Shield size={15} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="text-white font-bold text-base leading-none tracking-tight">
              Sentinel<span style={{ color: '#0ea5e9' }}>AI</span>
            </div>
            <div className="text-slate-500 text-[10px] mt-0.5">Cybersecurity Platform</div>
          </div>
        )}
        <button onClick={onToggle}
          className={`text-slate-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-700/50 ${collapsed ? '' : 'ml-auto'}`}>
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-1">
        {navGroups.map(group => (
          <div key={group.label}>
            {!collapsed && (
              <div className="px-4 py-1.5 text-[10px] font-bold text-slate-600 uppercase tracking-widest">{group.label}</div>
            )}
            {group.items.map(item => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <div key={item.id} className="relative group">
                  <button onClick={() => onSelect(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm relative
                      ${isActive
                        ? 'text-white'
                        : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/40'
                      }`}
                    style={isActive ? {
                      background: 'linear-gradient(90deg, rgba(14,165,233,0.12), rgba(14,165,233,0.04))',
                      borderRight: '2px solid #0ea5e9'
                    } : {}}>
                    <Icon size={15} className="flex-shrink-0"
                      style={{ color: isActive ? '#0ea5e9' : undefined }} />
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-left truncate">{item.label}</span>
                        {item.badge && (
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${badgeColors[item.badge] || 'bg-slate-700/50 text-slate-400 border-slate-600/50'}`}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                  {/* Tooltip on collapsed */}
                  {collapsed && (
                    <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(10,22,40,0.95)', border: '1px solid rgba(14,165,233,0.2)', color: '#e2e8f0' }}>
                      {item.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-800/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-slate-500">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-glow" />
              All systems normal
            </div>
            <span className="text-slate-700 font-mono text-[10px]">v2.4.1</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-xl hover:bg-slate-800/50 cursor-pointer transition-colors">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>SC</div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-white">SOC Analyst</div>
              <div className="text-[10px] text-slate-500">L2 · CISO Team</div>
            </div>
            <LogOut size={12} className="text-slate-600 hover:text-red-400 transition-colors" />
          </div>
        </div>
      )}
    </aside>
  );
}

// ── Top Nav ────────────────────────────────────────────────────────────────
function TopNav({ onChatOpen, sidebarCollapsed, onSidebarToggle }: {
  onChatOpen: () => void;
  sidebarCollapsed: boolean;
  onSidebarToggle: () => void;
}) {
  const [time, setTime] = useState<Date | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    setTime(new Date());
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const notifs = [
    { type: 'critical', msg: 'Account takeover detected — Arjun Sharma', time: '2m ago', action: 'View Incident' },
    { type: 'high', msg: 'Ransomware propagation contained in VLAN-10', time: '18m ago', action: 'View Details' },
    { type: 'medium', msg: 'Credential stuffing attack ongoing — 12K attempts', time: '1h ago', action: 'Review' },
    { type: 'info', msg: 'Security score updated: 73/100', time: '2h ago', action: null },
  ];

  const critCount = notifs.filter(n => n.type === 'critical' || n.type === 'high').length;

  return (
    <header className="h-14 flex items-center gap-3 px-4 border-b border-slate-800/60 glass-strong sticky top-0 z-20">
      {/* Mobile sidebar toggle */}
      <button onClick={onSidebarToggle} className="md:hidden text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-700/50 transition-all">
        <Menu size={16} />
      </button>

      {/* Search */}
      <div className={`relative transition-all duration-200 ${searchFocused ? 'flex-1 max-w-md' : 'w-56'}`}>
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          placeholder="Search threats, IPs, transactions…"
          className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs transition-all"
          style={{
            background: 'rgba(15,23,42,0.6)',
            border: searchFocused ? '1px solid rgba(14,165,233,0.4)' : '1px solid rgba(51,65,85,0.5)',
            color: '#e2e8f0',
            outline: 'none',
          }}
        />
        {query && (
          <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
            <X size={10} />
          </button>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Live indicator */}
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold"
        style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', color: '#10b981' }}>
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-glow" />
        LIVE
        <span className="hidden lg:inline text-green-600">· 4 Active Incidents</span>
      </div>

      {/* Clock */}
      <div className="hidden lg:block font-mono text-xs text-slate-500 tabular-nums min-w-[72px] text-right">
        {time ? formatTime(time) : '--:--:--'}
      </div>

      {/* AI Assistant button */}
      <button onClick={onChatOpen}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-white border transition-all hover:scale-105 hover:shadow-lg"
        style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(14,165,233,0.15))', border: '1px solid rgba(139,92,246,0.3)', boxShadow: '0 0 10px rgba(139,92,246,0.1)' }}>
        <Bot size={13} style={{ color: '#a78bfa' }} />
        AI Assistant
      </button>

      {/* Notifications */}
      <div className="relative">
        <button onClick={() => setNotifOpen(!notifOpen)}
          className="relative w-8 h-8 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all">
          <Bell size={15} />
          {critCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-white bg-red-500 animate-pulse">
              {critCount}
            </span>
          )}
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-10 w-84 glass-strong rounded-2xl border border-slate-700/50 z-50 overflow-hidden shadow-2xl"
            style={{ width: 320 }}>
            <div className="px-4 py-3 border-b border-slate-700/50 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-white">Notifications</span>
                <span className="ml-2 text-xs text-slate-500">{notifs.length} alerts</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-[10px] text-cyan-400 hover:text-cyan-300 transition-colors">Mark all read</button>
                <button onClick={() => setNotifOpen(false)} className="text-slate-500 hover:text-white transition-colors p-0.5 rounded">
                  <X size={13} />
                </button>
              </div>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifs.map((n, i) => (
                <div key={i} className="px-4 py-3 border-b border-slate-800/50 hover:bg-slate-800/30 cursor-pointer group transition-colors">
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.type === 'critical' ? 'bg-red-400' : n.type === 'high' ? 'bg-orange-400' : n.type === 'medium' ? 'bg-yellow-400' : 'bg-blue-400'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 leading-relaxed">{n.msg}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-slate-600">{n.time}</span>
                        {n.action && <span className="text-[10px] text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">{n.action} →</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 text-center">
              <button className="text-xs text-slate-500 hover:text-white transition-colors">View all alerts</button>
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800/60">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white cursor-pointer hover:ring-2 hover:ring-cyan-500/40 transition-all"
          style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
          SC
        </div>
        <div className="hidden lg:block">
          <div className="text-xs font-semibold text-white leading-none">SOC Analyst</div>
          <div className="text-[10px] text-slate-500 mt-0.5">L2 · CISO Team</div>
        </div>
      </div>
    </header>
  );
}

// ── Metric Cards ───────────────────────────────────────────────────────────
interface MetricData {
  label: string; value: number; prefix?: string; suffix?: string;
  change: number; color: string; icon: React.ElementType;
  detail: string; trend: 'up-bad' | 'up-good' | 'down-good' | 'down-bad';
}

function MetricCard({ metric }: { metric: MetricData }) {
  const Icon = metric.icon;
  const display = useAnimatedCounter(metric.value);
  const isPositiveChange = metric.trend === 'up-good' || metric.trend === 'down-good'
    ? (metric.trend === 'up-good' ? metric.change > 0 : metric.change < 0)
    : (metric.trend === 'up-bad' ? metric.change < 0 : metric.change > 0);

  return (
    <div className="glass rounded-2xl p-5 card-hover border border-slate-800/60 relative overflow-hidden group cursor-pointer"
      style={{ '--hover-color': metric.color } as React.CSSProperties}>
      {/* Subtle glow on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top left, ${metric.color}08, transparent 60%)` }} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${metric.color}15`, border: `1px solid ${metric.color}25` }}>
            <Icon size={16} style={{ color: metric.color }} />
          </div>
          <div className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${isPositiveChange ? 'text-green-400 bg-green-400/10 border border-green-400/20' : 'text-red-400 bg-red-400/10 border border-red-400/20'}`}>
            {metric.change > 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
            {Math.abs(metric.change)}%
          </div>
        </div>

        <div className="text-2xl font-black mono tracking-tight" style={{ color: metric.color }}>
          {metric.prefix}{display.toLocaleString('en-IN')}{metric.suffix}
        </div>
        <div className="text-xs text-slate-400 mt-1 font-medium">{metric.label}</div>
        <div className="text-[10px] text-slate-600 mt-1.5 flex items-center gap-1">
          <Info size={9} />
          {metric.detail}
        </div>

        {/* Mini sparkline bar */}
        <div className="mt-3 h-0.5 rounded-full overflow-hidden bg-slate-800/80">
          <div className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${Math.min(85, 30 + Math.abs(display % 60))}%`,
              background: `linear-gradient(90deg, ${metric.color}90, ${metric.color})`
            }} />
        </div>
      </div>
    </div>
  );
}

// ── Status Bar ─────────────────────────────────────────────────────────────
function StatusBar({ liveThreats, blockedAttacks }: { liveThreats: number; blockedAttacks: number }) {
  const [blink, setBlink] = useState(true);
  useEffect(() => { const t = setInterval(() => setBlink(b => !b), 800); return () => clearInterval(t); }, []);

  const items = [
    { label: 'AI Engine', status: 'online', color: '#10b981' },
    { label: 'SIEM Feed', status: 'online', color: '#10b981' },
    { label: 'Threat Intel', status: 'online', color: '#10b981' },
    { label: 'Quantum Monitor', status: 'active', color: '#f97316' },
  ];

  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-2xl border border-slate-800/60 flex-wrap"
      style={{ background: 'rgba(2,6,23,0.6)' }}>
      <div className="flex items-center gap-2 mr-3">
        <div className="w-2 h-2 rounded-full bg-red-400" style={{ opacity: blink ? 1 : 0.2, transition: 'opacity 0.3s' }} />
        <span className="text-xs font-bold text-white">{liveThreats} Live Threats</span>
      </div>
      <div className="h-4 w-px bg-slate-700" />
      <span className="text-xs text-slate-500">{blockedAttacks.toLocaleString()} attacks blocked today</span>
      <div className="h-4 w-px bg-slate-700 hidden md:block" />
      <div className="hidden md:flex items-center gap-3">
        {items.map(it => (
          <div key={it.label} className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: it.color }} />
            <span className="text-[10px] text-slate-500">{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── AI Correlation Engine ──────────────────────────────────────────────────
const nodeData = [
  { id: 'customer', label: 'Customer', x: 350, y: 200, color: '#0ea5e9', icon: '👤', risk: 'high' },
  { id: 'transaction', label: 'Transaction', x: 200, y: 110, color: '#ef4444', icon: '💳', risk: 'critical' },
  { id: 'device', label: 'Device', x: 500, y: 110, color: '#f97316', icon: '📱', risk: 'high' },
  { id: 'ip', label: 'IP Address', x: 110, y: 270, color: '#ef4444', icon: '🌐', risk: 'critical' },
  { id: 'location', label: 'Location', x: 590, y: 270, color: '#eab308', icon: '📍', risk: 'medium' },
  { id: 'login', label: 'Login Event', x: 195, y: 360, color: '#f97316', icon: '🔐', risk: 'high' },
  { id: 'firewall', label: 'Firewall', x: 80, y: 140, color: '#8b5cf6', icon: '🔥', risk: 'medium' },
  { id: 'endpoint', label: 'Endpoint', x: 590, y: 360, color: '#ef4444', icon: '💻', risk: 'critical' },
  { id: 'network', label: 'Network', x: 450, y: 360, color: '#8b5cf6', icon: '📡', risk: 'high' },
  { id: 'malware', label: 'Malware', x: 75, y: 360, color: '#ef4444', icon: '🦠', risk: 'critical' },
  { id: 'bank', label: 'Bank Account', x: 625, y: 160, color: '#10b981', icon: '🏦', risk: 'medium' },
];

const edges = [
  ['customer', 'transaction'], ['customer', 'device'], ['customer', 'login'],
  ['transaction', 'ip'], ['transaction', 'location'], ['device', 'endpoint'],
  ['ip', 'firewall'], ['ip', 'malware'], ['login', 'location'],
  ['endpoint', 'malware'], ['network', 'endpoint'], ['customer', 'bank'],
  ['device', 'bank'], ['login', 'malware'],
];

const nodeExplanations: Record<string, { title: string; reasons: string[]; confidence: number; actions: string[] }> = {
  customer: { title: 'High-Risk Customer Detected', reasons: ['Account age < 30 days', 'KYC document mismatch', '3 new devices in 24h', 'Behaviour deviation score: 94%'], confidence: 97, actions: ['Freeze Account', 'Force KYC Review', 'Alert Relationship Manager'] },
  transaction: { title: 'Fraudulent Transaction Flagged', reasons: ['₹8,47,000 to unknown beneficiary', 'Outside normal transaction window (3 AM)', 'Amount 1247% above 180-day average', 'Geographic anomaly: Mumbai → Lagos'], confidence: 99, actions: ['Block Transaction', 'Notify Customer', 'Create Incident'] },
  device: { title: 'Compromised Device Fingerprint', reasons: ['Unrecognized device — first seen ever', 'Emulator indicators detected (Android 9)', 'Rooted/jailbroken device signals', 'VPN + proxy active simultaneously'], confidence: 95, actions: ['Block Device', 'Request Re-authentication', 'Log for Forensics'] },
  ip: { title: 'Malicious IP Address', reasons: ['IP: 185.220.101.47 — Tor exit node', 'Listed in 14 threat intelligence blocklists', '247 prior attacks traced to this IP', 'ASN: AS4766 — flagged infrastructure'], confidence: 99, actions: ['Block IP Range', 'Report to CERT-In', 'Update Firewall Rules'] },
  location: { title: 'Impossible Travel Detected', reasons: ['Current: Lagos, Nigeria', 'Previous login: Mumbai (only 4 minutes ago)', 'Travel speed required: 8,400 km/h', 'Nigeria country risk score: CRITICAL'], confidence: 99, actions: ['Block Session', 'Notify SOC', 'Initiate Step-Up Auth'] },
  login: { title: 'Suspicious Login Activity', reasons: ['5 failed MFA attempts before success', 'OTP interception suspected (SIM-swap)', 'Session token reuse pattern detected', 'Login at 03:47 AM IST — unusual for this user'], confidence: 91, actions: ['Terminate Session', 'Force MFA Reset', 'SIM-Swap Investigation'] },
  firewall: { title: 'Firewall Alert Correlated', reasons: ['Port scan from same /24 IP range', 'C2 connection attempt on port 4444', '847 packets blocked in 10 seconds', 'Rule triggered: GEO_BLOCK_NG'], confidence: 88, actions: ['Update Geo-block Rules', 'Enable Rate Limiting', 'Alert NOC'] },
  endpoint: { title: 'Endpoint Compromise Confirmed', reasons: ['Trojan.GenericKD active on WKST-0047', 'Keylogger capturing banking credentials', 'C2 beacon to 91.108.4.200:443', 'Memory injection in explorer.exe (PID: 4821)'], confidence: 96, actions: ['Isolate Endpoint', 'Run EDR Remediation', 'Preserve Forensic Image'] },
  network: { title: 'Lateral Movement Detected', reasons: ['SMB traffic to 12 previously unseen hosts', 'LDAP enumeration from compromised account', 'DNS tunneling from 10.0.1.87', 'Data exfiltration: 2.1 GB in 10 minutes'], confidence: 87, actions: ['Segment Network', 'Block SMB', 'Engage IR Team'] },
  malware: { title: 'Banking Malware Campaign', reasons: ['Dridex banking trojan variant identified', 'Targets HDFC, SBI, ICICI customer bases', 'Credential harvesting confirmed via IOC match', '47 indicators of compromise matched'], confidence: 98, actions: ['Deploy IoC Block List', 'Notify Impacted Users', 'Submit to VirusTotal'] },
  bank: { title: 'Account Under Active Attack', reasons: ['New beneficiary added 12 min before transaction', 'Identical attack pattern: 3 other accounts today', 'SWIFT MT103 message anomaly detected', 'Recommended: Immediate account freeze'], confidence: 94, actions: ['Freeze Account', 'Halt SWIFT Transfer', 'Alert RBI'] },
};

function AICorrelationEngine() {
  const [selected, setSelected] = useState<string>('transaction');
  const [frame, setFrame] = useState(0);
  const [tooltip, setTooltip] = useState<{ id: string; x: number; y: number } | null>(null);

  useEffect(() => {
    const t = setInterval(() => setFrame(f => (f + 1) % 100), 40);
    return () => clearInterval(t);
  }, []);

  const riskColor = (r: string) => ({ critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#10b981' }[r] || '#10b981');
  const expl = selected ? nodeExplanations[selected] : null;

  return (
    <div className="glass rounded-2xl border border-slate-800/60 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800/60 flex items-center justify-between flex-wrap gap-2"
        style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.06), transparent)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.25)' }}>
            <Network size={15} style={{ color: '#a78bfa' }} />
          </div>
          <div>
            <div className="text-white font-bold text-sm">AI Correlation Engine</div>
            <div className="text-slate-500 text-[10px]">Graph Neural Network — entity relationship mapping</div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: 'rgba(16,185,129,0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.25)' }}>● GNN ACTIVE</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <HelpCircle size={12} />
          Click any node to see AI explanation
        </div>
      </div>

      <div className="flex flex-col lg:flex-row" style={{ minHeight: 460 }}>
        {/* Graph canvas */}
        <div className="flex-1 relative overflow-hidden" style={{ background: 'radial-gradient(ellipse at 40% 50%, rgba(139,92,246,0.04) 0%, transparent 60%)' }}>
          {/* Legend */}
          <div className="absolute top-3 left-3 flex gap-3 z-10 flex-wrap">
            {[['Critical', '#ef4444'], ['High', '#f97316'], ['Medium', '#eab308'], ['Low/Info', '#10b981']].map(([l, c]) => (
              <div key={l} className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <div className="w-2 h-2 rounded-full" style={{ background: c as string }} />
                {l}
              </div>
            ))}
          </div>

          <svg width="100%" height="460" viewBox="0 0 720 460" preserveAspectRatio="xMidYMid meet">
            <defs>
              <filter id="glow-sm">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <marker id="arr" markerWidth="5" markerHeight="4" refX="3" refY="2" orient="auto">
                <polygon points="0 0, 5 2, 0 4" fill="rgba(14,165,233,0.4)" />
              </marker>
            </defs>

            {edges.map(([f, t], i) => {
              const fn = nodeData.find(n => n.id === f)!;
              const tn = nodeData.find(n => n.id === t)!;
              const active = selected === f || selected === t;
              const p = ((frame + i * 7) % 100) / 100;
              const px = fn.x + (tn.x - fn.x) * p;
              const py = fn.y + (tn.y - fn.y) * p;
              return (
                <g key={`${f}-${t}`}>
                  <line x1={fn.x} y1={fn.y} x2={tn.x} y2={tn.y}
                    stroke={active ? 'rgba(14,165,233,0.55)' : 'rgba(14,165,233,0.1)'}
                    strokeWidth={active ? 2 : 1}
                    strokeDasharray={active ? 'none' : '3 6'}
                    markerEnd="url(#arr)"
                  />
                  {active && <circle cx={px} cy={py} r={3} fill="#0ea5e9" opacity={0.9} filter="url(#glow-sm)" />}
                </g>
              );
            })}

            {nodeData.map(node => {
              const isSel = selected === node.id;
              const c = riskColor(node.risk);
              return (
                <g key={node.id} className="cursor-pointer" onClick={() => setSelected(node.id === selected ? '' : node.id)}
                  onMouseEnter={() => setTooltip({ id: node.id, x: node.x, y: node.y })}
                  onMouseLeave={() => setTooltip(null)}>
                  {/* Selection ring */}
                  {isSel && <circle cx={node.x} cy={node.y} r={36} fill="none" stroke={c} strokeWidth={1} opacity={0.3} strokeDasharray="4 4" />}
                  {/* Glow circle */}
                  <circle cx={node.x} cy={node.y} r={isSel ? 26 : 20}
                    fill={`${c}12`} stroke={isSel ? c : `${c}45`}
                    strokeWidth={isSel ? 2 : 1.5}
                    filter={isSel ? 'url(#glow-sm)' : undefined}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <text x={node.x} y={node.y + 5} textAnchor="middle" fontSize="13" style={{ userSelect: 'none' }}>{node.icon}</text>
                  <text x={node.x} y={node.y + 38} textAnchor="middle" fontSize="9"
                    fill={isSel ? c : '#475569'} fontWeight={isSel ? '700' : '400'} style={{ userSelect: 'none' }}>
                    {node.label}
                  </text>
                  {/* Risk dot */}
                  <circle cx={node.x + 16} cy={node.y - 16} r={4} fill={c} opacity={0.9} />
                </g>
              );
            })}

            {/* Hover tooltip on graph */}
            {tooltip && !selected && (
              <g>
                <rect x={tooltip.x - 50} y={tooltip.y - 42} width="100" height="24" rx="6"
                  fill="rgba(10,22,40,0.95)" stroke="rgba(14,165,233,0.2)" strokeWidth="1" />
                <text x={tooltip.x} y={tooltip.y - 25} textAnchor="middle" fontSize="10" fill="#94a3b8">
                  {nodeExplanations[tooltip.id]?.title.split(' ').slice(0, 3).join(' ')}…
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Side panel — explanation */}
        <div className="w-full lg:w-72 border-t lg:border-t-0 lg:border-l border-slate-800/60 flex flex-col"
          style={{ background: 'rgba(2,6,23,0.4)' }}>
          {expl ? (
            <>
              <div className="px-4 py-3 border-b border-slate-800/50">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">AI Analysis</span>
                  <span className="badge-critical text-[9px] px-1.5 py-0.5 rounded-full font-bold">THREAT</span>
                </div>
                <h4 className="text-white font-bold text-sm leading-snug">{expl.title}</h4>
              </div>

              <div className="p-4 flex-1 overflow-y-auto space-y-4">
                {/* Evidence */}
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Why AI Flagged This</div>
                  <div className="space-y-1.5">
                    {expl.reasons.map((r, i) => (
                      <div key={i} className="flex gap-2.5 items-start p-2 rounded-lg" style={{ background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.08)' }}>
                        <span className="text-red-500 text-xs flex-shrink-0 font-bold mt-0.5">✕</span>
                        <span className="text-xs text-slate-300 leading-relaxed">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confidence */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">AI Confidence</span>
                    <span className="text-sm font-black" style={{ color: '#10b981' }}>{expl.confidence}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full relative overflow-hidden"
                      style={{ width: `${expl.confidence}%`, background: 'linear-gradient(90deg, #0ea5e9, #10b981)' }}>
                      <div className="absolute inset-0 bg-white/10 animate-pulse" />
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-600 mt-1">Based on 2.4M indicators & 847 behavioral models</div>
                </div>

                {/* Actions */}
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Recommended Actions</div>
                  <div className="space-y-1.5">
                    {expl.actions.map((a, i) => (
                      <button key={a}
                        className="w-full text-left text-xs px-3 py-2 rounded-xl flex items-center gap-2 font-medium transition-all hover:scale-[1.02]"
                        style={{
                          background: i === 0 ? 'rgba(239,68,68,0.08)' : 'rgba(14,165,233,0.06)',
                          border: `1px solid ${i === 0 ? 'rgba(239,68,68,0.18)' : 'rgba(14,165,233,0.12)'}`,
                          color: i === 0 ? '#f87171' : '#94a3b8',
                        }}>
                        <Zap size={10} />
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}>
                <Network size={24} style={{ color: '#8b5cf6' }} />
              </div>
              <p className="text-sm font-semibold text-slate-400">Select a node</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">Click any entity in the graph to see the AI&apos;s detailed threat analysis and evidence</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Live Transaction Monitor ───────────────────────────────────────────────
function LiveTransactionMonitor() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [filter, setFilter] = useState<string>('All');
  const [paused, setPaused] = useState(false);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      const tx = generateTransaction();
      setNewIds(s => new Set([...s, tx.id]));
      setTransactions(prev => [tx, ...prev.slice(0, 19)]);
      setTimeout(() => setNewIds(s => { const ns = new Set(s); ns.delete(tx.id); return ns; }), 1500);
    }, 2000);
    return () => clearInterval(t);
  }, [paused]);

  const statusStyle: Record<string, { bg: string; color: string }> = {
    Safe: { bg: 'rgba(16,185,129,0.1)', color: '#10b981' },
    Suspicious: { bg: 'rgba(249,115,22,0.1)', color: '#f97316' },
    Fraud: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444' },
    Blocked: { bg: 'rgba(139,92,246,0.1)', color: '#8b5cf6' },
  };

  const filtered = filter === 'All' ? transactions : transactions.filter(t => t.status === filter);
  const counts = transactions.reduce((a, t) => { a[t.status] = (a[t.status] || 0) + 1; return a; }, {} as Record<string, number>);

  return (
    <div className="glass rounded-2xl border border-slate-800/60 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800/60">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.2)' }}>
              <Activity size={15} style={{ color: '#0ea5e9' }} />
            </div>
            <div>
              <div className="text-white font-bold text-sm">Live Transaction Monitor</div>
              <div className="text-slate-500 text-[10px]">Real-time fraud detection across all channels</div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-glow" />
              Streaming
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setPaused(p => !p)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all hover:scale-105"
              style={{
                background: paused ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
                border: paused ? '1px solid rgba(16,185,129,0.2)' : '1px solid rgba(239,68,68,0.2)',
                color: paused ? '#10b981' : '#ef4444',
              }}>
              {paused ? <Play size={11} /> : <Pause size={11} />}
              {paused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </div>

        {/* Filter pills + counts */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {['All', 'Safe', 'Suspicious', 'Fraud', 'Blocked'].map(f => {
            const count = f === 'All' ? transactions.length : (counts[f] || 0);
            const active = filter === f;
            return (
              <button key={f} onClick={() => setFilter(f)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium border transition-all"
                style={{
                  background: active ? (statusStyle[f]?.bg || 'rgba(14,165,233,0.1)') : 'transparent',
                  border: active ? `1px solid ${statusStyle[f]?.color || '#0ea5e9'}40` : '1px solid rgba(51,65,85,0.5)',
                  color: active ? (statusStyle[f]?.color || '#0ea5e9') : '#64748b',
                }}>
                {f}
                <span className="font-mono font-bold">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr style={{ background: 'rgba(15,23,42,0.4)', borderBottom: '1px solid rgba(30,41,59,0.6)' }}>
              {['Transaction ID', 'Customer', 'Amount', 'Location', 'Device', 'Risk Score', 'Status', 'AI Decision'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 10).map((tx, i) => {
              const isNew = newIds.has(tx.id);
              const st = statusStyle[tx.status] || statusStyle.Safe;
              return (
                <tr key={tx.id}
                  className="border-b border-slate-800/40 hover:bg-slate-800/25 transition-colors cursor-pointer group"
                  style={{ animation: isNew ? 'countUp 0.4s ease forwards' : undefined, background: isNew ? 'rgba(14,165,233,0.04)' : undefined }}>
                  <td className="px-4 py-3 font-mono font-medium" style={{ color: '#38bdf8' }}>
                    <div className="flex items-center gap-1.5">
                      {tx.id}
                      <ExternalLink size={9} className="text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-300 font-medium">{tx.customer}</td>
                  <td className="px-4 py-3 font-mono font-bold text-white">{formatCurrency(tx.amount)}</td>
                  <td className="px-4 py-3 text-slate-400">{tx.location}</td>
                  <td className="px-4 py-3 text-slate-500 max-w-28 truncate">{tx.device}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${tx.riskScore}%`, background: getRiskColor(tx.riskScore) }} />
                      </div>
                      <span className="font-bold mono" style={{ color: getRiskColor(tx.riskScore) }}>{tx.riskScore}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{ background: st.bg, color: st.color, border: `1px solid ${st.color}30` }}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{tx.aiDecision}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-800/60 flex items-center justify-between"
        style={{ background: 'rgba(15,23,42,0.3)' }}>
        <span className="text-xs text-slate-600">Showing {Math.min(10, filtered.length)} of {filtered.length} transactions</span>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
          View all transactions <ArrowRight size={10} />
        </button>
      </div>
    </div>
  );
}

// ── Cyber Telemetry Panel ──────────────────────────────────────────────────
function CyberTelemetryPanel() {
  const [events, setEvents] = useState<TelemetryEvent[]>(initialTelemetry);
  const [filter, setFilter] = useState<string>('all');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setEvents(prev => [generateTelemetryEvent(), ...prev.slice(0, 49)]);
    }, 1000);
    return () => clearInterval(t);
  }, [paused]);

  const sevColor: Record<string, string> = { critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#10b981', info: '#0ea5e9' };
  const types = ['all', 'firewall', 'ids', 'siem', 'endpoint', 'dns', 'auth', 'vpn', 'cloud'];
  const filtered = filter === 'all' ? events : events.filter(e => e.type === filter);

  return (
    <div className="glass rounded-2xl border border-slate-800/60 flex flex-col" style={{ height: 480 }}>
      <div className="px-4 py-4 border-b border-slate-800/60">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(6,182,212,0.12)', border: '1px solid rgba(6,182,212,0.2)' }}>
              <Radio size={15} style={{ color: '#06b6d4' }} />
            </div>
            <div>
              <div className="text-white font-bold text-sm">Cyber Telemetry Feed</div>
              <div className="text-slate-500 text-[10px]">Unified SIEM/XDR event stream</div>
            </div>
          </div>
          <button onClick={() => setPaused(p => !p)}
            className="text-xs px-2.5 py-1 rounded-lg border transition-all"
            style={{ border: '1px solid rgba(51,65,85,0.5)', color: '#64748b' }}>
            {paused ? <Play size={11} /> : <Pause size={11} />}
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {types.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all duration-200 cursor-pointer ${filter === t ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
              style={filter === t ? { background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.3)', color: '#06b6d4' } : { border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
              {t === 'all' ? 'All' : getTelemetryLabel(t)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-slate-800/30">
        {filtered.map(ev => (
          <div key={ev.id} className="flex items-start gap-3 px-4 py-2.5 hover:bg-slate-800/20 transition-colors cursor-pointer group"
            style={{ borderLeft: `2px solid ${sevColor[ev.severity]}` }}>
            <span className="text-sm flex-shrink-0 mt-0.5">{getTelemetryIcon(ev.type)}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <span className={`${getSeverityBg(ev.severity)} px-1.5 py-0.5 rounded text-[9px] font-bold uppercase`}>{ev.severity}</span>
                <span className="text-[10px] text-slate-600 mono font-medium">{ev.source}</span>
                <span className="text-[10px] text-slate-700 ml-auto mono">{formatTime(ev.timestamp)}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{ev.message}</p>
            </div>
            <Copy size={10} className="text-slate-700 group-hover:text-slate-500 transition-colors flex-shrink-0 mt-1 cursor-pointer" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Fraud Detection ────────────────────────────────────────────────────────
function FraudDetectionPanel() {
  return (
    <div className="glass rounded-2xl border border-slate-800/60 p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <ShieldAlert size={15} style={{ color: '#f87171' }} />
        </div>
        <div>
          <div className="text-white font-bold text-sm">Fraud Detection Analytics</div>
          <div className="text-slate-500 text-[10px]">ML-powered behavioral analysis · Updated every 60s</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <TrendingUp size={10} /> Fraud Trends — Last 7 Months
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <AreaChart data={fraudTrendData}>
              <defs>
                <linearGradient id="gFraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gSusp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,41,59,0.5)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="fraud" stroke="#ef4444" fill="url(#gFraud)" strokeWidth={2} name="Fraud Cases" />
              <Area type="monotone" dataKey="suspicious" stroke="#f97316" fill="url(#gSusp)" strokeWidth={2} name="Suspicious" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Globe size={10} /> Geo Anomalies by Country
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={geoAnomalyData} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,41,59,0.5)" />
              <XAxis type="number" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="country" type="category" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} width={55} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="attempts" name="Attempts" radius={[0, 4, 4, 0]}>
                {geoAnomalyData.map((_, i) => <Cell key={i} fill={`rgba(239,68,68,${0.9 - i * 0.08})`} />)}
              </Bar>
              <Bar dataKey="blocked" name="Blocked" radius={[0, 4, 4, 0]}>
                {geoAnomalyData.map((_, i) => <Cell key={i} fill={`rgba(16,185,129,${0.8 - i * 0.08})`} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Eye size={10} /> Behavior Deviation — Vikram Singh
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <RadarChart data={behaviorRadarData}>
              <PolarGrid stroke="rgba(30,41,59,0.6)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#475569', fontSize: 9 }} />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar name="Baseline" dataKey="normal" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.08} strokeWidth={2} />
              <Radar name="Current" dataKey="current" stroke="#ef4444" fill="#ef4444" fillOpacity={0.18} strokeWidth={2} />
              <Tooltip content={<ChartTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Activity size={10} /> 24H Attack Volume
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <LineChart data={attackVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,41,59,0.5)" />
              <XAxis dataKey="hour" tick={{ fill: '#475569', fontSize: 8 }} axisLine={false} tickLine={false} interval={5} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="attacks" stroke="#ef4444" strokeWidth={2} dot={false} name="Attacks" />
              <Line type="monotone" dataKey="blocked" stroke="#10b981" strokeWidth={2} dot={false} name="Blocked" />
              <Line type="monotone" dataKey="fraud" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Fraud" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* High risk customers */}
      <div className="mt-5 pt-5 border-t border-slate-800/50">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5"><AlertTriangle size={10} /> High Risk Customers</span>
          <span className="text-slate-700 font-normal normal-case">{highRiskCustomers.length} customers flagged</span>
        </div>
        <div className="space-y-2">
          {highRiskCustomers.map((c, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800/30 cursor-pointer transition-colors group border border-transparent hover:border-slate-700/50">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${getRiskColor(c.score)}, ${getRiskColor(c.score)}80)` }}>
                {c.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white font-semibold">{c.name}</span>
                  <span className="mono text-xs font-bold" style={{ color: getRiskColor(c.score) }}>{c.score}</span>
                </div>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {c.flags.map(f => <span key={f} className="text-[9px] px-1.5 py-0.5 rounded badge-high">{f}</span>)}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <div className="text-xs text-slate-400">{c.transactions} txns</div>
                  <div className="text-[10px] text-slate-600">today</div>
                </div>
                <ChevronRight size={13} className="text-slate-700 group-hover:text-slate-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Quantum Risk Monitor ───────────────────────────────────────────────────
function QuantumRiskMonitor() {
  const [subActiveTab, setSubActiveTab] = useState('summary');
  const [lastUpdated, setLastUpdated] = useState('11:20:00');

  useEffect(() => {
    const t = setInterval(() => {
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'threats', label: 'Threats' },
    { id: 'operational-health', label: 'Operational Health' },
    { id: 'data-security', label: 'Data Security' },
  ];

  // Recharts data for the Quantum Adoption chart
  const adoptionData = [
    { name: 'Feb 15', sessions: 200000 },
    { name: 'Feb 18', sessions: 450000 },
    { name: 'Feb 21', sessions: 600000 },
    { name: 'Feb 24', sessions: 850000 },
    { name: 'Feb 27', sessions: 1100000 },
    { name: 'Mar 01', sessions: 1500000 }, // Peak
    { name: 'Mar 04', sessions: 1350000 },
    { name: 'Mar 07', sessions: 1400000 },
    { name: 'Mar 10', sessions: 1420000 },
    { name: 'Mar 13', sessions: 1450000 },
    { name: 'Mar 16', sessions: 1480000 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left Side: Title and Active Tab Pill */}
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-black text-white tracking-tight">Command Center</h2>
          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.2)', color: '#f97316' }}>
            Quantum Readiness
          </span>
        </div>

        {/* Middle: Secondary Navigation Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/60 border border-slate-900">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                subActiveTab === tab.id
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Side: Meta controls */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
            <Clock size={11} className="text-slate-600 animate-spin-slow" />
            Last Updated {lastUpdated}
          </div>
          <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border border-slate-800 bg-slate-950/40 text-slate-400 hover:text-white transition-colors">
            <Filter size={11} /> Filters
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border border-slate-800 bg-slate-950/40 text-slate-400 hover:text-white transition-colors">
            Past 24 Hours <ChevronDown size={10} />
          </button>
        </div>
      </div>

      {/* Main Sankey Flow Diagram Card */}
      <div className="relative rounded-3xl border border-slate-800/80 p-6 overflow-hidden flex flex-col justify-between"
        style={{ height: 480, background: 'rgba(6,10,24,0.6)' }}>
        
        {/* Glow backdrop decorative circles */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

        {/* Flow SVG Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 480" fill="none">
          <defs>
            {/* Gradients */}
            <linearGradient id="flowGrad1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGrad2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGrad3" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGrad4" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#64748b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGradToInternet" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGradToSaaS" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGradToPrivate" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGradPAToInternet" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGradPAToSaaS" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="flowGradPAToPrivate" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Flow Lines (Sources to Middle) */}
          {/* IoT to NGFW */}
          <path d="M 170 110 C 270 110, 310 160, 410 160" stroke="url(#flowGrad1)" strokeWidth="6" />
          {/* Users to NGFW */}
          <path d="M 170 240 C 270 240, 310 160, 410 160" stroke="url(#flowGrad2)" strokeWidth="12" />
          {/* Users to Prisma Access */}
          <path d="M 170 240 C 270 240, 310 320, 410 320" stroke="url(#flowGrad3)" strokeWidth="12" />
          {/* Other to Prisma Access */}
          <path d="M 170 370 C 270 370, 310 320, 410 320" stroke="url(#flowGrad4)" strokeWidth="4" />

          {/* Flow Lines (Middle to Category Apps) */}
          {/* NGFW to Internet */}
          <path d="M 550 160 C 620 160, 650 120, 715 120" stroke="url(#flowGradToInternet)" strokeWidth="10" />
          {/* NGFW to SaaS */}
          <path d="M 550 160 C 620 160, 650 240, 715 240" stroke="url(#flowGradToSaaS)" strokeWidth="10" />
          {/* NGFW to Private */}
          <path d="M 550 160 C 620 160, 650 360, 715 360" stroke="url(#flowGradToPrivate)" strokeWidth="4" />

          {/* PA to Internet */}
          <path d="M 550 320 C 620 320, 650 120, 715 120" stroke="url(#flowGradPAToInternet)" strokeWidth="6" />
          {/* PA to SaaS */}
          <path d="M 550 320 C 620 320, 650 240, 715 240" stroke="url(#flowGradPAToSaaS)" strokeWidth="12" />
          {/* PA to Private */}
          <path d="M 550 320 C 620 320, 650 360, 715 360" stroke="url(#flowGradPAToPrivate)" strokeWidth="8" />

          {/* Flow Lines (Category Apps to Details far right) */}
          {/* Internet details */}
          <path d="M 810 120 C 830 120, 835 70, 855 70" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
          <path d="M 810 120 H 855" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
          <path d="M 810 120 C 830 120, 835 170, 855 170" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />

          {/* SaaS details */}
          <path d="M 810 240 C 830 240, 835 210, 855 210" stroke="#fb923c" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
          <path d="M 810 240 H 855" stroke="#fb923c" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
          <path d="M 810 240 C 830 240, 835 290, 855 290" stroke="#fb923c" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />

          {/* Private details */}
          <path d="M 810 360 C 830 360, 835 330, 855 330" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
          <path d="M 810 360 H 855" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
          <path d="M 810 360 C 830 360, 835 410, 855 410" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />

          {/* Animated flowing packets overlay (moving dash offsets) */}
          <path d="M 170 110 C 270 110, 310 160, 410 160" stroke="#06b6d4" strokeWidth="1.5" fill="none" strokeDasharray="5 15" className="animate-flow-dash" style={{ animation: 'threat-flow 4s linear infinite' }} />
          <path d="M 170 240 C 270 240, 310 160, 410 160" stroke="#06b6d4" strokeWidth="1.5" fill="none" strokeDasharray="5 15" className="animate-flow-dash" style={{ animation: 'threat-flow 3s linear infinite' }} />
          <path d="M 170 240 C 270 240, 310 320, 410 320" stroke="#8b5cf6" strokeWidth="1.5" fill="none" strokeDasharray="5 15" className="animate-flow-dash" style={{ animation: 'threat-flow 3.5s linear infinite' }} />
          <path d="M 550 160 C 620 160, 650 120, 715 120" stroke="#10b981" strokeWidth="1.5" fill="none" strokeDasharray="5 15" className="animate-flow-dash" style={{ animation: 'threat-flow 2.5s linear infinite' }} />
          <path d="M 550 320 C 620 320, 650 240, 715 240" stroke="#fb923c" strokeWidth="1.5" fill="none" strokeDasharray="5 15" className="animate-flow-dash" style={{ animation: 'threat-flow 3s linear infinite' }} />
          <path d="M 550 320 C 620 320, 650 360, 715 360" stroke="#0ea5e9" strokeWidth="1.5" fill="none" strokeDasharray="5 15" className="animate-flow-dash" style={{ animation: 'threat-flow 2.8s linear infinite' }} />
        </svg>

        {/* HTML Node Elements overlayed via absolute position percentages */}
        {/* Source Nodes */}
        {/* Node 1: IoT Assets */}
        <div className="absolute left-[6%] top-[12%] -translate-y-1/2 w-28 h-28 rounded-full border border-slate-800/80 bg-slate-950/90 flex flex-col items-center justify-center text-center p-2 backdrop-blur-sm shadow-xl hover:border-amber-500/40 transition-colors cursor-pointer group">
          <div className="absolute -inset-1 rounded-full border border-dashed border-amber-500/10 group-hover:animate-spin-slow pointer-events-none" />
          <div className="text-base font-black text-white mono">24k</div>
          <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 leading-none">IoT & IT Assets</div>
          <div className="text-[8px] font-medium text-slate-500 mt-1.5">32 GB Transferred</div>
        </div>

        {/* Node 2: Users */}
        <div className="absolute left-[6%] top-[48%] -translate-y-1/2 w-28 h-28 rounded-full border border-slate-800/80 bg-slate-950/90 flex flex-col items-center justify-center text-center p-2 backdrop-blur-sm shadow-xl hover:border-pink-500/40 transition-colors cursor-pointer group">
          <div className="absolute -inset-1 rounded-full border border-dashed border-pink-500/10 group-hover:animate-spin-slow pointer-events-none" />
          <div className="text-base font-black text-white mono">300k</div>
          <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 leading-none">Users</div>
          <div className="text-[8px] font-medium text-slate-500 mt-1.5">100 GB Transferred</div>
        </div>

        {/* Node 3: Other */}
        <div className="absolute left-[6%] top-[82%] -translate-y-1/2 w-28 h-28 rounded-full border border-slate-800/80 bg-slate-950/90 flex flex-col items-center justify-center text-center p-2 backdrop-blur-sm shadow-xl hover:border-slate-500/40 transition-colors cursor-pointer group">
          <div className="absolute -inset-1 rounded-full border border-dashed border-slate-600/10 group-hover:animate-spin-slow pointer-events-none" />
          <div className="text-base font-black text-white mono">10k</div>
          <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 leading-none">Other</div>
          <div className="text-[8px] font-medium text-slate-500 mt-1.5">20 GB Transferred</div>
        </div>

        {/* Middle Gateway Nodes */}
        {/* NGFW Node */}
        <div className="absolute left-[38%] top-[30%] -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-cyan-500/20 bg-slate-950/95 flex flex-col items-center justify-center text-center p-2 shadow-[0_0_30px_rgba(6,182,212,0.06)] hover:border-cyan-400/40 transition-colors cursor-pointer group">
          <div className="absolute -inset-1.5 rounded-full border border-cyan-500/5 animate-pulse" />
          <div className="text-xs font-black text-white uppercase tracking-widest">NGFW</div>
          <div className="text-[10px] font-black text-cyan-400 mt-1">30 of 81</div>
          <div className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">Quantum Ready</div>
        </div>

        {/* Prisma Access Node */}
        <div className="absolute left-[38%] top-[68%] -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-purple-500/20 bg-slate-950/95 flex flex-col items-center justify-center text-center p-2 shadow-[0_0_30px_rgba(139,92,246,0.06)] hover:border-purple-400/40 transition-colors cursor-pointer group">
          <div className="absolute -inset-1.5 rounded-full border border-purple-500/5 animate-pulse" />
          <div className="text-xs font-black text-white uppercase tracking-widest leading-none">Prisma Access</div>
          <div className="text-[10px] font-black text-purple-400 mt-1.5">30 of 32 Locations</div>
          <div className="text-[8px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">Quantum Ready</div>
        </div>

        {/* Right Category Nodes */}
        {/* Internet Apps Category */}
        <div className="absolute left-[68%] top-[23%] -translate-x-1/2 -translate-y-1/2 py-2 px-3.5 rounded-2xl border border-slate-800/80 bg-slate-950/90 flex flex-col items-center justify-center text-center backdrop-blur-sm min-w-[110px]">
          <div className="text-sm font-black text-white mono leading-none">101</div>
          <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Internet Apps</div>
        </div>

        {/* SaaS Apps Category */}
        <div className="absolute left-[68%] top-[48%] -translate-x-1/2 -translate-y-1/2 py-2 px-3.5 rounded-2xl border border-slate-800/80 bg-slate-950/90 flex flex-col items-center justify-center text-center backdrop-blur-sm min-w-[110px]">
          <div className="text-sm font-black text-white mono leading-none">323</div>
          <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">SaaS Apps</div>
        </div>

        {/* Private Apps Category */}
        <div className="absolute left-[68%] top-[73%] -translate-x-1/2 -translate-y-1/2 py-2 px-3.5 rounded-2xl border border-slate-800/80 bg-slate-950/90 flex flex-col items-center justify-center text-center backdrop-blur-sm min-w-[110px]">
          <div className="text-sm font-black text-white mono leading-none">52</div>
          <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Private Apps</div>
        </div>

        {/* Far Right Apps Lists */}
        {/* Internet Apps List */}
        <div className="absolute left-[83%] top-[4%] flex flex-col gap-2 w-[14%]">
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Globe size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">Web-Browsing</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">5.4 GB</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Bot size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">Google</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">3.2 GB</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Mail size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">IMAP</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">2.9 GB</span>
            </div>
          </div>
          <span className="text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer text-[8px] mt-0.5 self-start transition-colors">View All</span>
        </div>

        {/* SaaS Apps List */}
        <div className="absolute left-[83%] top-[34%] flex flex-col gap-2 w-[14%]">
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Zap size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">Slack</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">10.4 GB</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Shield size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">ServiceNow</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">6.8 GB</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Activity size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">Salesforce</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">4.5 GB</span>
            </div>
          </div>
          <span className="text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer text-[8px] mt-0.5 self-start transition-colors">View All</span>
        </div>

        {/* Private Apps List */}
        <div className="absolute left-[83%] top-[63%] flex flex-col gap-2 w-[14%]">
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <FileText size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">Jira</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">16.3 GB</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Network size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">Confluence</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">13.8 GB</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
            <Lock size={10} className="text-slate-500" />
            <div className="flex flex-col">
              <span className="font-bold text-slate-200">Microsoft SMB</span>
              <span className="text-[8px] text-slate-500 mono leading-none mt-0.5">8.7 GB</span>
            </div>
          </div>
          <span className="text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer text-[8px] mt-0.5 self-start transition-colors">View All</span>
        </div>

      </div>

      {/* Bottom Grid Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Panel 1: Total Sessions */}
        <div className="glass rounded-2xl border border-slate-800/60 p-4 flex flex-col justify-between relative" style={{ minHeight: 200 }}>
          <span className="text-cyan-400 hover:text-cyan-300 font-bold cursor-pointer text-[9px] absolute right-4 top-4 transition-colors">View All</span>
          <div>
            <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Sessions</div>
            <div className="text-2xl font-black text-white mono mt-1 leading-none">3.0 M</div>
          </div>

          <div className="space-y-3 mt-4">
            {/* Secure Row */}
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-200">Secure</span>
                  <span className="text-[9px] text-slate-500 mono leading-none mt-0.5">1.32 M</span>
                </div>
              </div>
              {/* Sparkline simulation */}
              <svg className="w-16 h-5" viewBox="0 0 60 20">
                <path d="M 0 15 Q 15 10 30 14 T 60 5" fill="none" stroke="#10b981" strokeWidth="1.5" />
              </svg>
              <span className="text-[9px] font-bold text-green-400 flex items-center gap-0.5">
                <TrendingUp size={8} /> 5%
              </span>
            </div>

            {/* Weak Row */}
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-200">Weak</span>
                  <span className="text-[9px] text-slate-500 mono leading-none mt-0.5">915k</span>
                </div>
              </div>
              <svg className="w-16 h-5" viewBox="0 0 60 20">
                <path d="M 0 8 Q 15 12 30 5 T 60 12" fill="none" stroke="#f97316" strokeWidth="1.5" />
              </svg>
              <span className="text-[9px] font-bold text-orange-400 flex items-center gap-0.5">
                <TrendingUp size={8} /> 3%
              </span>
            </div>

            {/* Vulnerable Row */}
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-200">Vulnerable</span>
                  <span className="text-[9px] text-slate-500 mono leading-none mt-0.5">765k</span>
                </div>
              </div>
              <svg className="w-16 h-5" viewBox="0 0 60 20">
                <path d="M 0 12 Q 15 8 30 15 T 60 10" fill="none" stroke="#ef4444" strokeWidth="1.5" />
              </svg>
              <span className="text-[9px] font-bold text-red-400 flex items-center gap-0.5">
                <TrendingUp size={8} /> 2%
              </span>
            </div>
          </div>
        </div>

        {/* Panel 2: Quantum Readiness */}
        <div className="glass rounded-2xl border border-slate-800/60 p-4 flex flex-col justify-between" style={{ minHeight: 200 }}>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Quantum Readiness</span>
            <button className="text-[9px] font-bold px-2 py-1 rounded-lg border border-slate-800 bg-slate-950/40 text-slate-400 hover:text-white transition-colors cursor-pointer">
              Generate Report
            </button>
          </div>

          <div className="space-y-2.5 mt-3">
            <div className="flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-850 bg-slate-950/20 hover:border-slate-800 transition-colors cursor-pointer group">
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold text-white truncate">51 of 81 NGFWs Not Ready</div>
                <div className="text-[8px] text-slate-500 mt-0.5">20 Hardware | 31 Software</div>
              </div>
              <ChevronRight size={12} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
            </div>

            <div className="flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-850 bg-slate-950/20 hover:border-slate-850 transition-colors cursor-pointer group">
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold text-white truncate">2 of 32 Prisma Access Not Ready</div>
                <div className="text-[8px] text-slate-500 mt-0.5">Upgrade to PA Version 6.x</div>
              </div>
              <ChevronRight size={12} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
            </div>

            <div className="flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-850 bg-slate-950/20 hover:border-slate-850 transition-colors cursor-pointer group">
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold text-white truncate">26k of 300k User Devices Not Ready</div>
                <div className="text-[8px] text-slate-500 mt-0.5">Upgrade to Agent (6.x) | Browser (131)</div>
              </div>
              <ChevronRight size={12} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
            </div>
          </div>
        </div>

        {/* Panel 3: Quantum Adoption Chart */}
        <div className="glass rounded-2xl border border-slate-800/60 p-4 flex flex-col justify-between relative" style={{ minHeight: 200 }}>
          <span className="text-cyan-400 hover:text-cyan-300 font-bold cursor-pointer text-[9px] absolute right-4 top-4 transition-colors">View All</span>
          <div>
            <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Quantum Adoption</div>
            <div className="text-[10px] text-slate-500 mt-0.5">30 Days High: <span className="text-cyan-400 font-bold">1.5 M</span></div>
          </div>

          {/* Area Chart mapping adopt */}
          <div className="h-24 w-full mt-2 relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adoptionData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="adoptGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="sessions" stroke="#06b6d4" strokeWidth={1.5} fill="url(#adoptGlow)" dot={false} />
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="tooltip">
                          <p className="font-bold text-cyan-400 text-[10px]">1.5 M PQC Secure Sessions</p>
                          <p className="text-[8px] text-slate-400 mt-0.5">March 1, 2026 at 6:20 PM</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
            
            {/* Custom visual hover tooltip matching mockup */}
            <div className="absolute right-6 top-1 border border-cyan-500/20 bg-slate-950/90 rounded-lg p-1.5 text-[8px] pointer-events-none shadow-lg">
              <span className="font-bold text-cyan-400 block leading-none">1.5 M PQC Sessions</span>
              <span className="text-[7px] text-slate-500 block mt-0.5">March 1, 2026 at 6:20 PM</span>
            </div>
            <div className="flex justify-between items-center text-[8px] text-slate-600 mt-1 px-1">
              <span>0</span>
              <span>30 Days</span>
            </div>
          </div>
        </div>

        {/* Panel 4: Compliance Score */}
        <div className="glass rounded-2xl border border-slate-800/60 p-4 flex flex-col justify-between" style={{ minHeight: 200 }}>
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Compliance Score</div>

          <div className="space-y-4 mt-3 flex-1 flex flex-col justify-center">
            {/* FIPS */}
            <div>
              <div className="flex justify-between items-center text-[10px] mb-1">
                <span className="font-bold text-white">FIPS</span>
                <span className="font-black text-orange-400 mono">60%</span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full relative overflow-visible">
                <div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-orange-400" style={{ width: '60%' }} />
                {/* Industry Average Marker */}
                <div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-3 bg-cyan-400 rounded-sm" style={{ left: '78%' }} title="Industry Average: 78%" />
                <span className="absolute top-3 text-[7px] text-slate-500" style={{ left: '78%', transform: 'translateX(-50%)' }}>Avg: 78%</span>
              </div>
            </div>

            {/* NIST */}
            <div className="mt-4">
              <div className="flex justify-between items-center text-[10px] mb-1">
                <span className="font-bold text-white">NIST</span>
                <span className="font-black text-red-500 mono">30%</span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full relative overflow-visible">
                <div className="h-full rounded-full bg-gradient-to-r from-red-600 to-red-400" style={{ width: '30%' }} />
                {/* Industry Average Marker */}
                <div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-3 bg-cyan-400 rounded-sm" style={{ left: '71%' }} title="Industry Average: 71%" />
                <span className="absolute top-3 text-[7px] text-slate-500" style={{ left: '71%', transform: 'translateX(-50%)' }}>Avg: 71%</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ── Security Score ─────────────────────────────────────────────────────────
function SecurityScorePanel() {
  const scores = [
    { label: 'Overall Security', value: securityScores.overall, color: '#0ea5e9', desc: 'Good posture, 3 critical gaps' },
    { label: 'Cyber Risk', value: securityScores.cyber, color: '#f97316', desc: 'Lateral movement risk elevated' },
    { label: 'Fraud Risk', value: securityScores.fraud, color: '#8b5cf6', desc: 'ML models performing well' },
    { label: 'Quantum Readiness', value: securityScores.quantum, color: '#ef4444', desc: 'Urgent: RSA-1024 in use' },
  ];

  return (
    <div className="glass rounded-2xl border border-slate-800/60 p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.2)' }}>
          <Shield size={15} style={{ color: '#38bdf8' }} />
        </div>
        <div>
          <div className="text-white font-bold text-sm">Security Score</div>
          <div className="text-slate-500 text-[10px]">Updated every 15 minutes</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {scores.map((s, i) => {
          const c = 2 * Math.PI * 38;
          const offset = c * (1 - s.value / 100);
          return (
            <div key={i} className="p-4 rounded-xl hover:bg-slate-800/20 cursor-pointer transition-colors border border-transparent hover:border-slate-700/40"
              style={{ background: 'rgba(15,23,42,0.4)' }}>
              <div className="flex items-center gap-3">
                <div className="relative w-16 h-16 flex-shrink-0">
                  <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                    <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(30,41,59,0.8)" strokeWidth="7" />
                    <circle cx="40" cy="40" r="38" fill="none" stroke={s.color} strokeWidth="7"
                      strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
                      style={{ filter: `drop-shadow(0 0 6px ${s.color}50)`, transition: 'stroke-dashoffset 2s ease' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-black" style={{ color: s.color }}>{s.value}</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white leading-snug">{s.label}</div>
                  <div className="text-[10px] text-slate-500 mt-1 leading-relaxed">{s.desc}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="mt-4 pt-4 border-t border-slate-800/50 space-y-2">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Quick Actions</div>
        {[
          { label: 'Run Security Assessment', color: '#0ea5e9', icon: RefreshCw },
          { label: 'Download Full Report', color: '#10b981', icon: Download },
        ].map(a => {
          const Icon = a.icon;
          return (
            <button key={a.label}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all hover:scale-[1.02]"
              style={{ background: `${a.color}08`, border: `1px solid ${a.color}18`, color: '#94a3b8' }}>
              <Icon size={11} style={{ color: a.color }} />
              {a.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Threat Map (react-simple-maps) ─────────────────────────────────────────
import dynamic from 'next/dynamic';

const WorldMapInner = dynamic(() => import('@/components/WorldMap'), { ssr: false, loading: () => (
  <div className="flex items-center justify-center" style={{ height: 300 }}>
    <div className="text-slate-600 text-xs flex items-center gap-2">
      <div className="w-4 h-4 rounded-full border-2 border-cyan-500/40 border-t-cyan-400 animate-spin" />
      Loading map data…
    </div>
  </div>
) });

function ThreatMap() {
  const sevColors: Record<string, string> = { critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#10b981' };
  const totalAttacks = attackOrigins.reduce((s, o) => s + o.attacks, 0);

  return (
    <div className="glass rounded-2xl border border-slate-800/60 p-5">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(6,182,212,0.12)', border: '1px solid rgba(6,182,212,0.2)' }}>
          <Globe size={15} style={{ color: '#22d3ee' }} />
        </div>
        <div className="flex-1">
          <div className="text-white font-bold text-sm">Global Threat Intelligence Map</div>
          <div className="text-slate-500 text-[10px]">{totalAttacks.toLocaleString()} attacks detected · Target: India 🇮🇳</div>
        </div>
        <div className="flex items-center gap-3">
          {Object.entries(sevColors).map(([s, c]) => (
            <div key={s} className="hidden sm:flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: c }} />
              <span className="text-[10px] text-slate-500 capitalize">{s}</span>
            </div>
          ))}
          <div className="flex items-center gap-1 text-xs text-red-400 ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse-glow" />
            {attackOrigins.filter(o => o.intensity === 'critical').length} Critical
          </div>
        </div>
      </div>

      {/* World Map */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(2,6,23,0.8)', border: '1px solid rgba(14,165,233,0.08)' }}>
        <WorldMapInner attackOrigins={attackOrigins} sevColors={sevColors} />
      </div>

      {/* Attack origin cards */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {attackOrigins.slice(0, 4).map((o, i) => (
          <div key={i} className="p-3 rounded-xl text-center border border-slate-800/50 hover:border-slate-700/60 transition-colors cursor-pointer group"
            style={{ background: 'rgba(15,23,42,0.4)' }}>
            <div className="text-lg font-black mono" style={{ color: sevColors[o.intensity] }}>{o.attacks.toLocaleString()}</div>
            <div className="text-[10px] text-slate-400 mt-0.5 font-medium">{o.country}</div>
            <div className={`text-[9px] font-bold mt-1.5 px-1.5 py-0.5 rounded-full inline-block ${getSeverityBg(o.intensity === 'critical' ? 'critical' : o.intensity === 'high' ? 'high' : 'medium')}`}>
              {o.intensity}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


// ── Incident Response ──────────────────────────────────────────────────────
function IncidentResponsePanel() {
  const [expanded, setExpanded] = useState<string>(incidents[0].id);
  const sevColor: Record<string, string> = { critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#10b981' };
  const statusColor: Record<string, string> = { open: '#ef4444', investigating: '#f97316', contained: '#eab308', resolved: '#10b981' };
  const statusIcon: Record<string, string> = { open: '🔴', investigating: '🟠', contained: '🟡', resolved: '🟢' };

  return (
    <div className="glass rounded-2xl border border-slate-800/60 p-5">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.2)' }}>
            <AlertTriangle size={15} style={{ color: '#fb923c' }} />
          </div>
          <div>
            <div className="text-white font-bold text-sm">Incident Response</div>
            <div className="text-slate-500 text-[10px]">AI-guided investigation & automated playbooks</div>
          </div>
        </div>
        <div className="flex gap-2">
          {[['open', '#ef4444'], ['investigating', '#f97316'], ['contained', '#eab308'], ['resolved', '#10b981']].map(([s, c]) => {
            const count = incidents.filter(i => i.status === s).length;
            return count > 0 ? (
              <span key={s} className="text-[10px] font-bold px-2 py-0.5 rounded-full capitalize"
                style={{ background: `${c}12`, color: c as string, border: `1px solid ${c}25` }}>
                {statusIcon[s as string]} {count} {s}
              </span>
            ) : null;
          })}
        </div>
      </div>

      <div className="space-y-2.5">
        {incidents.map(inc => (
          <div key={inc.id} className="rounded-2xl overflow-hidden border transition-all"
            style={{ borderColor: `${sevColor[inc.severity]}18`, background: `${sevColor[inc.severity]}03` }}>
            <button className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-800/20 transition-colors"
              onClick={() => setExpanded(expanded === inc.id ? '' : inc.id)}>
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: sevColor[inc.severity], boxShadow: `0 0 8px ${sevColor[inc.severity]}60` }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-white">{inc.title}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${getSeverityBg(inc.severity)}`}>{inc.severity}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase capitalize"
                    style={{ background: `${statusColor[inc.status]}12`, color: statusColor[inc.status], border: `1px solid ${statusColor[inc.status]}25` }}>
                    {statusIcon[inc.status]} {inc.status}
                  </span>
                </div>
                <div className="flex gap-3 mt-1 text-[10px] text-slate-500 flex-wrap">
                  <span className="mono font-medium">{inc.id}</span>
                  <span>{formatRelativeTime(inc.timestamp)}</span>
                  {inc.customer && <span>· {inc.customer}</span>}
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold" style={{ color: '#10b981' }}>{inc.aiConfidence}%</div>
                  <div className="text-[9px] text-slate-600">AI confidence</div>
                </div>
                {expanded === inc.id ? <ChevronUp size={14} className="text-slate-500" /> : <ChevronDown size={14} className="text-slate-500" />}
              </div>
            </button>

            {expanded === inc.id && (
              <div className="border-t border-slate-800/50 px-4 py-4">
                <div className="grid md:grid-cols-3 gap-5">
                  {/* Timeline */}
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Response Timeline</div>
                    <div className="space-y-2.5">
                      {inc.timeline.map((t, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white ${t.done ? '' : 'bg-slate-800 border border-slate-700'}`}
                            style={t.done ? { background: `linear-gradient(135deg, #10b981, #059669)` } : {}}>
                            {t.done ? <CheckCircle size={11} /> : <Clock size={10} className="text-slate-600" />}
                          </div>
                          <div className="flex-1 flex items-center justify-between">
                            <span className={`text-xs ${t.done ? 'text-slate-300' : 'text-slate-600'}`}>{t.label}</span>
                            {t.done && <span className="text-[10px] mono text-slate-600">{t.time}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Evidence */}
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">AI Evidence</div>
                    <div className="space-y-1.5">
                      {inc.explanation.map((e, i) => (
                        <div key={i} className="flex gap-2 text-xs text-slate-300 items-start">
                          <span className="text-red-400 flex-shrink-0 font-bold mt-0.5">•</span>
                          <span className="leading-relaxed">{e}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Recommended Actions</div>
                    <div className="space-y-2">
                      {inc.actions.map((a, i) => (
                        <button key={a}
                          className="w-full text-left text-xs px-3 py-2 rounded-xl flex items-center gap-2 font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
                          style={{
                            background: i === 0 ? 'rgba(239,68,68,0.08)' : 'rgba(14,165,233,0.05)',
                            border: `1px solid ${i === 0 ? 'rgba(239,68,68,0.18)' : 'rgba(14,165,233,0.1)'}`,
                            color: i === 0 ? '#f87171' : '#64748b',
                          }}>
                          <Zap size={10} />
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Reports ────────────────────────────────────────────────────────────────
function ReportsPanel() {
  const reports = [
    { name: 'Executive Summary', desc: 'C-suite overview of posture, incidents & risk', type: 'PDF', icon: '📊', color: '#0ea5e9', size: '2.1 MB' },
    { name: 'SOC Incident Report', desc: 'Full technical analysis of all incidents', type: 'PDF', icon: '🔍', color: '#8b5cf6', size: '4.7 MB' },
    { name: 'Fraud Analytics', desc: 'Transaction fraud stats & pattern analysis', type: 'CSV', icon: '💳', color: '#ef4444', size: '1.3 MB' },
    { name: 'Quantum Risk Assessment', desc: 'Post-quantum cryptography vulnerability report', type: 'PDF', icon: '⚛️', color: '#10b981', size: '3.2 MB' },
    { name: 'RBI Compliance Report', desc: 'Regulatory compliance status & audit findings', type: 'PDF', icon: '📋', color: '#f97316', size: '5.8 MB' },
    { name: 'Threat Intelligence', desc: 'IOC feed analysis & threat actor profiling', type: 'PDF', icon: '🌍', color: '#06b6d4', size: '2.9 MB' },
  ];

  return (
    <div className="glass rounded-2xl border border-slate-800/60 p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.2)' }}>
          <FileText size={15} style={{ color: '#38bdf8' }} />
        </div>
        <div>
          <div className="text-white font-bold text-sm">Reports & Compliance</div>
          <div className="text-slate-500 text-[10px]">Generate and download compliance-ready reports</div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {reports.map((r, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border transition-all hover:border-slate-700/50 cursor-pointer group"
            style={{ background: 'rgba(15,23,42,0.4)', borderColor: 'rgba(30,41,59,0.6)' }}>
            <div className="text-2xl flex-shrink-0">{r.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">{r.name}</span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded mono"
                  style={{ background: `${r.color}12`, color: r.color, border: `1px solid ${r.color}25` }}>{r.type}</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{r.desc}</p>
              <p className="text-[10px] text-slate-700 mt-1">{r.size}</p>
            </div>
            <button className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border border-slate-700/50 hover:border-slate-500/60 group-hover:bg-slate-700/40 transition-all"
              style={{ color: r.color }}>
              <Download size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── AI Assistant ───────────────────────────────────────────────────────────
interface ChatMsg { role: 'user' | 'ai'; text: string; time: Date; }

const quickPrompts = [
  { label: '🔴 Analyze threats', query: 'Analyze current threats' },
  { label: '💳 Fraud summary', query: 'Show fraud summary' },
  { label: '⚛️ Quantum risk', query: 'Explain quantum risk' },
  { label: '📋 Generate report', query: 'Generate report' },
  { label: '🔍 Explain alert', query: 'Explain latest alert' },
];

function AIAssistant({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMsg[]>([{
    role: 'ai',
    text: aiResponses.greeting[0],
    time: new Date()
  }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 100); }, [open]);

  const send = useCallback((text?: string) => {
    const q = text || input;
    if (!q.trim()) return;
    setMessages(p => [...p, { role: 'user', text: q, time: new Date() }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const key = q.toLowerCase().includes('threat') ? 'threat' : q.toLowerCase().includes('fraud') ? 'fraud' : q.toLowerCase().includes('quantum') ? 'quantum' : q.toLowerCase().includes('report') ? 'report' : 'default';
      const arr = aiResponses[key] || aiResponses.default;
      setMessages(p => [...p, { role: 'ai', text: arr[Math.floor(Math.random() * arr.length)], time: new Date() }]);
      setTyping(false);
    }, 1200);
  }, [input]);

  if (!open) return null;

  return (
    <div className="fixed bottom-6 right-6 w-96 z-50 flex flex-col rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden"
      style={{ height: 560, background: 'rgba(2,6,23,0.95)', backdropFilter: 'blur(30px)', boxShadow: '0 0 60px rgba(139,92,246,0.15), 0 30px 60px rgba(0,0,0,0.6)' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800/70"
        style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(14,165,233,0.04))' }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #0ea5e9)' }}>
          <Bot size={17} className="text-white" />
        </div>
        <div className="flex-1">
          <div className="text-white font-bold text-sm">SentinelAI Assistant</div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-glow" />
            <span className="text-[10px] text-slate-500">GPT-4o · Threat Intelligence RAG</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-700/50 transition-all">
            <Maximize2 size={12} />
          </button>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-700/50 transition-all">
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Quick prompts */}
      <div className="flex gap-1.5 p-3 overflow-x-auto border-b border-slate-800/50" style={{ scrollbarWidth: 'none' }}>
        {quickPrompts.map(p => (
          <button key={p.query} onClick={() => send(p.query)}
            className="flex-shrink-0 px-2.5 py-1.5 rounded-xl text-[10px] font-medium border transition-all hover:scale-105 whitespace-nowrap"
            style={{ background: 'rgba(139,92,246,0.06)', borderColor: 'rgba(139,92,246,0.18)', color: '#a78bfa' }}>
            {p.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'ai' && (
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #0ea5e9)' }}>
                <Bot size={12} className="text-white" />
              </div>
            )}
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'chat-user' : 'chat-ai'} px-3.5 py-2.5`}>
              <p className="text-xs leading-relaxed">{msg.text}</p>
              <p className="text-[9px] opacity-40 mt-1.5">{time ? formatTime(msg.time) : '--:--:--'}</p>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-2 items-start">
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #0ea5e9)' }}>
              <Bot size={12} className="text-white" />
            </div>
            <div className="chat-ai px-3.5 py-3 flex items-center gap-1">
              {[0, 150, 300].map(d => (
                <div key={d} className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-3 pb-3 pt-2 border-t border-slate-800/60">
        <div className="flex gap-2 items-center">
          <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
            placeholder="Ask about threats, fraud, compliance…"
            className="flex-1 px-3.5 py-2.5 rounded-xl text-xs bg-slate-900/60 border border-slate-700/50 text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-purple-500/40 transition-colors"
          />
          <button onClick={() => send()}
            disabled={!input.trim()}
            className="w-9 h-9 flex items-center justify-center rounded-xl transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #0ea5e9)' }}>
            <Send size={13} className="text-white" />
          </button>
        </div>
        <p className="text-[10px] text-slate-700 mt-1.5 text-center">Press Enter to send · AI may make mistakes — verify critical decisions</p>
      </div>
    </div>
  );
}

// tiny local ref to time for AIAssistant (to avoid the formatTime(null) crash path in chat)
let time: Date | null = null;

// ── Dashboard overview section ─────────────────────────────────────────────
function DashboardOverview({ liveThreats, blockedAttacks, fraudAlerts }: { liveThreats: number; blockedAttacks: number; fraudAlerts: number }) {
  const metrics: MetricData[] = [
    { label: 'Total Transactions Today', value: 284739, change: 12, color: '#38bdf8', icon: Activity, detail: 'Across all channels (UPI, NEFT, SWIFT)', trend: 'up-good' },
    { label: 'Live Threats Detected', value: liveThreats, change: 23, color: '#f87171', icon: AlertTriangle, detail: '4 critical, 12 high, 31 medium severity', trend: 'up-bad' },
    { label: 'Fraud Alerts', value: fraudAlerts, change: -8, color: '#fb923c', icon: ShieldAlert, detail: '₹2.4Cr in attempted fraudulent transfers', trend: 'down-good' },
    { label: 'Quantum Risk Score', value: 42, suffix: '/100', change: 5, color: '#a78bfa', icon: Cpu, detail: 'RSA-1024 usage detected — urgent review', trend: 'up-bad' },
    { label: 'Attacks Blocked', value: blockedAttacks, change: -15, color: '#34d399', icon: Shield, detail: '99.2% block rate across all sensors', trend: 'up-good' },
    { label: 'AI Confidence Score', value: 96, suffix: '%', change: 2, color: '#22d3ee', icon: Eye, detail: 'Model accuracy across 847 classifiers', trend: 'up-good' },
  ];
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-5">
        {metrics.map((m, i) => <MetricCard key={i} metric={m} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2"><AICorrelationEngine /></div>
        <SecurityScorePanel />
      </div>

      <LiveTransactionMonitor />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <CyberTelemetryPanel />
        <ThreatMap />
      </div>

      <IncidentResponsePanel />
    </div>
  );
}

// ── Settings Placeholder ───────────────────────────────────────────────────
function SettingsPanel() {
  const settingGroups = [
    { title: 'Alerts & Notifications', items: ['Email alerts for critical incidents', 'SMS for fraud alerts', 'Slack integration', 'PagerDuty escalation'] },
    { title: 'AI & ML Configuration', items: ['Risk scoring thresholds', 'Model retraining schedule', 'Explainability verbosity', 'False positive tolerance'] },
    { title: 'Integrations', items: ['SIEM connector (Splunk/QRadar)', 'Threat intel feeds', 'SWIFT integration', 'Cloud provider APIs'] },
    { title: 'Compliance', items: ['RBI reporting schedule', 'Data retention policy', 'Audit log configuration', 'PCI-DSS controls'] },
  ];

  return (
    <div className="glass rounded-2xl border border-slate-800/60 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(100,116,139,0.15)', border: '1px solid rgba(100,116,139,0.25)' }}>
          <Settings size={15} style={{ color: '#94a3b8' }} />
        </div>
        <div>
          <div className="text-white font-bold">Platform Settings</div>
          <div className="text-slate-500 text-xs">Configure SentinelAI to match your SOC workflow</div>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {settingGroups.map((g, i) => (
          <div key={i} className="p-4 rounded-2xl border border-slate-800/50" style={{ background: 'rgba(15,23,42,0.4)' }}>
            <h3 className="text-sm font-bold text-white mb-3">{g.title}</h3>
            <div className="space-y-2">
              {g.items.map(item => (
                <div key={item} className="flex items-center justify-between py-1.5 border-b border-slate-800/30 last:border-0">
                  <span className="text-xs text-slate-400">{item}</span>
                  <div className="w-8 h-4 rounded-full bg-cyan-500/20 border border-cyan-500/30 relative cursor-pointer">
                    <div className="w-3 h-3 rounded-full bg-cyan-400 absolute top-0.5 right-0.5 shadow-sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────
export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [liveThreats, setLiveThreats] = useState(47);
  const [blockedAttacks, setBlockedAttacks] = useState(12847);
  const [fraudAlerts, setFraudAlerts] = useState(95);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    setMounted(true);
    const t = setInterval(() => {
      setLiveThreats(v => v + Math.floor(Math.random() * 2));
      setBlockedAttacks(v => v + Math.floor(Math.random() * 8) + 1);
      if (Math.random() > 0.75) setFraudAlerts(v => v + 1);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  // Update module-level time ref for the chat assistant
  useEffect(() => {
    const update = () => { time = new Date(); };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  const activeNav = navGroups.flatMap(g => g.items).find(i => i.id === activeSection);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard': return <DashboardOverview liveThreats={liveThreats} blockedAttacks={blockedAttacks} fraudAlerts={fraudAlerts} />;
      case 'ai-engine': return <AICorrelationEngine />;
      case 'fraud': return <FraudDetectionPanel />;
      case 'transactions': return <LiveTransactionMonitor />;
      case 'telemetry': return <CyberTelemetryPanel />;
      case 'quantum': return <QuantumRiskMonitor />;
      case 'threat-intel': return <ThreatMap />;
      case 'incidents': return <IncidentResponsePanel />;
      case 'reports': return <ReportsPanel />;
      case 'settings': return <SettingsPanel />;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#020617' }}>
      <Sidebar active={activeSection} onSelect={setActiveSection} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(c => !c)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav onChatOpen={() => setChatOpen(c => !c)} sidebarCollapsed={sidebarCollapsed} onSidebarToggle={() => setSidebarCollapsed(c => !c)} />

        <main className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Welcome banner — dismissible */}
          {showWelcome && activeSection === 'dashboard' && (
            <div className="rounded-2xl p-4 flex items-start justify-between gap-4 border"
              style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.06), rgba(139,92,246,0.04))', borderColor: 'rgba(14,165,233,0.12)' }}>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                  <Shield size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Welcome to SentinelAI — Banking Cybersecurity Command Center</div>
                  <div className="text-slate-400 text-xs mt-1 leading-relaxed">
                    <strong className="text-orange-400">4 active incidents</strong> require attention. The AI Correlation Engine has detected a high-confidence account takeover attempt. Click the <strong className="text-white">AI Correlation</strong> node or navigate to <strong className="text-white">Incidents</strong> to respond.
                  </div>
                  <div className="flex gap-2 mt-2.5">
                    <button onClick={() => setActiveSection('incidents')}
                      className="text-xs px-3 py-1.5 rounded-xl font-semibold text-white transition-all hover:scale-105"
                      style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                      View Incidents →
                    </button>
                    <button onClick={() => setActiveSection('ai-engine')}
                      className="text-xs px-3 py-1.5 rounded-xl font-medium border border-slate-700/50 text-slate-400 hover:text-white transition-all">
                      AI Correlation Engine
                    </button>
                  </div>
                </div>
              </div>
              <button onClick={() => setShowWelcome(false)} className="text-slate-600 hover:text-white transition-colors flex-shrink-0 p-1 rounded-lg hover:bg-slate-700/50">
                <X size={14} />
              </button>
            </div>
          )}

          {/* Breadcrumb + page header */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-[10px] text-slate-600 mb-1.5">
                <Link href="/" className="hover:text-slate-400 transition-colors">SentinelAI</Link>
                <ChevronRight size={10} />
                <span className="text-slate-400">{activeNav?.label || 'Dashboard'}</span>
              </div>
              <h1 className="text-xl font-black text-white">{activeNav?.label || 'Dashboard'}</h1>
              <p className="text-slate-500 text-xs mt-0.5">{activeNav?.desc || 'AI-Driven Cybersecurity Intelligence'} · {mounted ? new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) : ''}</p>
            </div>
            <div className="flex items-center gap-2">
              {activeSection === 'dashboard' && <StatusBar liveThreats={liveThreats} blockedAttacks={blockedAttacks} />}
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border border-slate-700/50 text-slate-500 hover:text-white hover:border-slate-600/60 transition-all">
                <RefreshCw size={11} /> Refresh
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                <Download size={11} /> Export
              </button>
            </div>
          </div>

          {/* Page content */}
          {mounted && renderContent()}
        </main>
      </div>

      {/* AI Chatbot */}
      <AIAssistant open={chatOpen} onClose={() => setChatOpen(false)} />

      {/* Floating AI button when chat is closed */}
      {!chatOpen && (
        <button onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-2xl transition-all hover:scale-110 hover:rotate-6 z-50 group"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #0ea5e9)', boxShadow: '0 0 30px rgba(139,92,246,0.35)' }}
          title="Open AI Assistant">
          <Bot size={22} />
          <span className="absolute -top-10 right-0 text-[10px] font-medium px-2.5 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{ background: 'rgba(10,22,40,0.95)', border: '1px solid rgba(139,92,246,0.3)', color: '#a78bfa' }}>
            AI Assistant ✨
          </span>
        </button>
      )}
    </div>
  );
}
