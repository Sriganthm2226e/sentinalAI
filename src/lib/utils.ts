import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatTime(date: Date | null): string {
  if (!date) return '--:--:--';
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function formatRelativeTime(date: Date): string {
  const diff = Date.now() - date.getTime();
  if (diff < 60000) return `${Math.floor(diff / 1000)}s ago`;
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return `${Math.floor(diff / 3600000)}h ago`;
}

export function getRiskColor(score: number): string {
  if (score >= 80) return '#ef4444';
  if (score >= 60) return '#f97316';
  if (score >= 40) return '#eab308';
  return '#10b981';
}

export function getRiskLabel(score: number): string {
  if (score >= 80) return 'Critical';
  if (score >= 60) return 'High';
  if (score >= 40) return 'Medium';
  return 'Low';
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'critical': return '#ef4444';
    case 'high': return '#f97316';
    case 'medium': return '#eab308';
    case 'low': return '#10b981';
    default: return '#0ea5e9';
  }
}

export function getSeverityBg(severity: string): string {
  switch (severity) {
    case 'critical': return 'badge-critical';
    case 'high': return 'badge-high';
    case 'medium': return 'badge-medium';
    case 'low': return 'badge-low';
    default: return 'badge-info';
  }
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'safe': return 'status-safe';
    case 'suspicious': return 'status-suspicious';
    case 'fraud': return 'status-fraud';
    case 'blocked': return 'status-blocked';
    default: return '';
  }
}

export function getTelemetryIcon(type: string): string {
  switch (type) {
    case 'firewall': return '🔥';
    case 'ids': return '🚨';
    case 'siem': return '📊';
    case 'endpoint': return '💻';
    case 'dns': return '🌐';
    case 'auth': return '🔐';
    case 'vpn': return '🔒';
    case 'cloud': return '☁️';
    default: return '📡';
  }
}

export function getTelemetryLabel(type: string): string {
  switch (type) {
    case 'firewall': return 'Firewall';
    case 'ids': return 'IDS Alert';
    case 'siem': return 'SIEM Event';
    case 'endpoint': return 'Endpoint';
    case 'dns': return 'DNS';
    case 'auth': return 'Auth Log';
    case 'vpn': return 'VPN';
    case 'cloud': return 'Cloud';
    default: return 'Unknown';
  }
}
