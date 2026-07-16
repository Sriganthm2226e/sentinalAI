// Mock data generators for SentinelAI dashboard

export const generateTransactionId = () => 
  `TXN-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;

export const generateSessionId = () =>
  `SES-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

export const customers = [
  'Arjun Sharma', 'Priya Patel', 'Rohit Verma', 'Sneha Gupta', 'Vikram Singh',
  'Ananya Krishnan', 'Rajesh Kumar', 'Meera Nair', 'Suresh Reddy', 'Pooja Mehta',
  'Amit Joshi', 'Kavya Rao', 'Deepak Malhotra', 'Neha Agarwal', 'Kiran Bose',
];

export const locations = [
  { city: 'Mumbai', country: 'India', lat: 19.076, lng: 72.877 },
  { city: 'Delhi', country: 'India', lat: 28.613, lng: 77.209 },
  { city: 'Beijing', country: 'China', lat: 39.905, lng: 116.391 },
  { city: 'Moscow', country: 'Russia', lat: 55.751, lng: 37.617 },
  { city: 'Lagos', country: 'Nigeria', lat: 6.524, lng: 3.379 },
  { city: 'Kyiv', country: 'Ukraine', lat: 50.450, lng: 30.523 },
  { city: 'São Paulo', country: 'Brazil', lat: -23.548, lng: -46.636 },
  { city: 'Jakarta', country: 'Indonesia', lat: -6.208, lng: 106.846 },
  { city: 'Bucharest', country: 'Romania', lat: 44.426, lng: 26.103 },
  { city: 'Minsk', country: 'Belarus', lat: 53.904, lng: 27.562 },
];

export const devices = [
  'Chrome/Windows', 'Safari/macOS', 'Mobile/Android', 'Firefox/Linux',
  'Edge/Windows', 'Mobile/iOS', 'Unknown Device', 'Tor Browser', 'Headless Chrome',
];

export const statuses = ['Safe', 'Safe', 'Safe', 'Suspicious', 'Fraud', 'Blocked'] as const;

export const aiDecisions = [
  'Approved', 'Approved', 'Approved', 'Review Required', 'Blocked - Fraud', 'Blocked - Risk',
];

export type TransactionStatus = typeof statuses[number];

export interface Transaction {
  id: string;
  customer: string;
  amount: number;
  location: string;
  device: string;
  riskScore: number;
  status: TransactionStatus;
  aiDecision: string;
  timestamp: Date;
  flag?: string;
}

export function generateTransaction(): Transaction {
  const statusIdx = Math.floor(Math.random() * statuses.length);
  const loc = locations[Math.floor(Math.random() * locations.length)];
  const risk = statusIdx === 0 ? Math.random() * 30 : 
               statusIdx === 1 ? 20 + Math.random() * 40 :
               statusIdx === 2 ? 20 + Math.random() * 40 :
               statusIdx === 3 ? 50 + Math.random() * 30 :
               70 + Math.random() * 30;
  
  return {
    id: generateTransactionId(),
    customer: customers[Math.floor(Math.random() * customers.length)],
    amount: Math.floor(Math.random() * 500000) + 1000,
    location: `${loc.city}, ${loc.country}`,
    device: devices[Math.floor(Math.random() * devices.length)],
    riskScore: Math.round(risk),
    status: statuses[statusIdx],
    aiDecision: aiDecisions[statusIdx],
    timestamp: new Date(),
    flag: statusIdx >= 3 ? ['Geo Anomaly', 'Device Mismatch', 'Impossible Travel', 'Malware Signal'][Math.floor(Math.random() * 4)] : undefined,
  };
}

export const initialTransactions: Transaction[] = Array.from({ length: 12 }, generateTransaction);

// Telemetry events
export type TelemetryType = 'firewall' | 'ids' | 'siem' | 'endpoint' | 'dns' | 'auth' | 'vpn' | 'cloud';

export interface TelemetryEvent {
  id: string;
  type: TelemetryType;
  message: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  source: string;
  timestamp: Date;
}

const telemetryTemplates: { type: TelemetryType; messages: string[]; severities: TelemetryEvent['severity'][] }[] = [
  {
    type: 'firewall',
    messages: [
      'BLOCK: Inbound connection from 185.220.101.47 on port 22',
      'ALERT: Port scan detected from 91.108.4.0/22',
      'DROP: Malformed packet from 103.21.244.0',
      'BLOCK: Geo-blocked traffic from CN→IN:443',
    ],
    severities: ['high', 'medium', 'low', 'high'],
  },
  {
    type: 'ids',
    messages: [
      'INTRUSION: SQL injection attempt on /api/transactions',
      'ALERT: Brute force detected - 247 failed logins in 60s',
      'DETECT: CVE-2024-3400 exploit attempt blocked',
      'SCAN: Nmap OS fingerprinting from 172.16.0.45',
      'QUANTUM ALERT: Non-PQC session harvested by external IP (HNDL risk)',
    ],
    severities: ['critical', 'high', 'critical', 'medium', 'critical'],
  },
  {
    type: 'siem',
    messages: [
      'CORRELATION: Multi-stage attack chain identified',
      'EVENT: Lateral movement detected in VLAN-10',
      'ALERT: Privilege escalation attempt by svc_account_01',
      'PATTERN: C2 beacon traffic to 45.142.212.100',
      'PQC KEM: Kyber-1024 quantum-safe handshake completed on NGFW-04',
    ],
    severities: ['critical', 'high', 'high', 'critical', 'low'],
  },
  {
    type: 'endpoint',
    messages: [
      'MALWARE: Trojan.GenericKD detected on WKST-0047',
      'ALERT: Ransomware behavior detected - file encryption started',
      'BLOCK: Suspicious PowerShell execution blocked',
      'DETECT: Memory injection in explorer.exe (PID: 4821)',
    ],
    severities: ['critical', 'critical', 'high', 'high'],
  },
  {
    type: 'dns',
    messages: [
      'QUERY: DGA domain queried - xn--p1acf.ru (suspicious)',
      'BLOCK: DNS-over-HTTPS to known C2 infrastructure',
      'ALERT: DNS tunneling detected from 10.0.1.87',
      'QUERY: Fast-flux domain resolved: evil-cdn.net',
      'ALERT: Quantum key exchange failure on DNS-GW-02',
    ],
    severities: ['high', 'critical', 'high', 'medium', 'critical'],
  },
  {
    type: 'auth',
    messages: [
      'FAIL: MFA bypass attempted for admin@bank.in',
      'SUCCESS: Login from new country (NG) for user priya.patel',
      'LOCK: Account locked after 5 failed attempts - arjun.sharma',
      'ALERT: Impossible travel - login from IN and US (2min gap)',
    ],
    severities: ['critical', 'high', 'medium', 'critical'],
  },
  {
    type: 'vpn',
    messages: [
      'CONNECT: VPN session from Tor exit node 185.220.101.32',
      'ALERT: Split tunneling bypass detected on VPN client',
      'SESSION: Unusual data volume via VPN (2.1GB in 10min)',
      'GEO: VPN IP mismatch - claimed IN, actual RU',
      'PRISMA: Quantum-safe IPsec tunnel created for backup replication',
    ],
    severities: ['high', 'medium', 'high', 'critical', 'low'],
  },
  {
    type: 'cloud',
    messages: [
      'S3: Public bucket access to sensitive-customer-data.s3',
      'IAM: Root account login from non-corporate IP',
      'ALERT: Large data export (15GB) from cloud DB',
      'CONFIG: Security group opened port 3389 to 0.0.0.0/0',
      'COMPLIANCE: NIST PQC migration status scan - 3 NGFWs outdated',
    ],
    severities: ['critical', 'critical', 'high', 'high', 'high'],
  },
];

export function generateTelemetryEvent(): TelemetryEvent {
  const template = telemetryTemplates[Math.floor(Math.random() * telemetryTemplates.length)];
  const idx = Math.floor(Math.random() * template.messages.length);
  return {
    id: Math.random().toString(36).substr(2, 9),
    type: template.type,
    message: template.messages[idx],
    severity: template.severities[idx],
    source: ['FW-01', 'IDS-CORE', 'SIEM', 'EDR-Agent', 'DNS-GW', 'AUTH-SVC', 'VPN-GW', 'AWS-CloudTrail'][Math.floor(Math.random() * 8)],
    timestamp: new Date(),
  };
}

export const initialTelemetry: TelemetryEvent[] = Array.from({ length: 20 }, generateTelemetryEvent);

// Chart data
export const fraudTrendData = [
  { month: 'Jan', fraud: 42, suspicious: 187, safe: 12480 },
  { month: 'Feb', fraud: 58, suspicious: 203, safe: 13210 },
  { month: 'Mar', fraud: 34, suspicious: 156, safe: 11890 },
  { month: 'Apr', fraud: 71, suspicious: 244, safe: 14320 },
  { month: 'May', fraud: 89, suspicious: 312, safe: 15100 },
  { month: 'Jun', fraud: 63, suspicious: 278, safe: 13870 },
  { month: 'Jul', fraud: 95, suspicious: 387, safe: 16240 },
];

export const geoAnomalyData = [
  { country: 'Nigeria', attempts: 234, blocked: 198 },
  { country: 'Russia', attempts: 189, blocked: 156 },
  { country: 'China', attempts: 312, blocked: 287 },
  { country: 'Romania', attempts: 87, blocked: 72 },
  { country: 'Ukraine', attempts: 145, blocked: 130 },
  { country: 'Brazil', attempts: 67, blocked: 45 },
];

export const behaviorRadarData = [
  { metric: 'Login Pattern', normal: 80, current: 45 },
  { metric: 'Tx Amount', normal: 75, current: 62 },
  { metric: 'Geo Stability', normal: 90, current: 20 },
  { metric: 'Device Trust', normal: 85, current: 30 },
  { metric: 'Time Pattern', normal: 70, current: 55 },
  { metric: 'IP Reputation', normal: 88, current: 15 },
];

export const attackVolumeData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  attacks: Math.floor(Math.random() * 200) + 20,
  blocked: Math.floor(Math.random() * 180) + 15,
  fraud: Math.floor(Math.random() * 30) + 2,
}));

// Threat intelligence map data
export const attackOrigins: {
  lat: number;
  lng: number;
  country: string;
  attacks: number;
  intensity: 'critical' | 'high' | 'medium' | 'low';
}[] = [
  { lat: 55.751, lng: 37.617, country: 'Russia', attacks: 1247, intensity: 'critical' },
  { lat: 39.905, lng: 116.391, country: 'China', attacks: 2103, intensity: 'critical' },
  { lat: 6.524, lng: 3.379, country: 'Nigeria', attacks: 876, intensity: 'high' },
  { lat: 50.450, lng: 30.523, country: 'Ukraine', attacks: 543, intensity: 'high' },
  { lat: 44.426, lng: 26.103, country: 'Romania', attacks: 324, intensity: 'medium' },
  { lat: -23.548, lng: -46.636, country: 'Brazil', attacks: 213, intensity: 'medium' },
  { lat: 37.090, lng: -95.712, country: 'USA', attacks: 189, intensity: 'low' },
  { lat: 52.132, lng: 5.291, country: 'Netherlands', attacks: 156, intensity: 'low' },
];

export const attackTarget = { lat: 20.593, lng: 78.963, country: 'India' };

// Incidents
export interface Incident {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'investigating' | 'contained' | 'resolved';
  customer?: string;
  aiConfidence: number;
  timeline: { label: string; time: string; done: boolean }[];
  explanation: string[];
  actions: string[];
  timestamp: Date;
}

export const incidents: Incident[] = [
  {
    id: 'INC-2024-001',
    title: 'Account Takeover - High Value Customer',
    severity: 'critical',
    status: 'investigating',
    customer: 'Arjun Sharma',
    aiConfidence: 97,
    timeline: [
      { label: 'Alert Generated', time: '09:12:34', done: true },
      { label: 'AI Correlated', time: '09:12:35', done: true },
      { label: 'SOC Notified', time: '09:12:40', done: true },
      { label: 'Transaction Blocked', time: '09:12:41', done: true },
      { label: 'Case Created', time: '09:13:00', done: false },
    ],
    explanation: [
      'Login from unusual country (Nigeria) - first time in 3 years',
      'Device fingerprint changed - new unrecognized device',
      'Impossible travel: Previous login in Mumbai 4 minutes ago',
      'Malware beacon detected on endpoint before login',
      'High-value transaction ₹8,47,000 to new beneficiary',
    ],
    actions: ['Block Transaction', 'Force MFA', 'Notify SOC', 'Freeze Session'],
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
  },
  {
    id: 'INC-2024-002',
    title: 'Ransomware Propagation - Internal Network',
    severity: 'critical',
    status: 'contained',
    aiConfidence: 99,
    timeline: [
      { label: 'Alert Generated', time: '08:45:12', done: true },
      { label: 'AI Correlated', time: '08:45:13', done: true },
      { label: 'SOC Notified', time: '08:45:20', done: true },
      { label: 'Transaction Blocked', time: '08:46:00', done: true },
      { label: 'Case Created', time: '08:47:30', done: true },
    ],
    explanation: [
      'WannaCry variant detected on 3 endpoints in VLAN-10',
      'Lateral movement via SMB port 445 observed',
      'File encryption pattern - 2,847 files in 60 seconds',
      'C2 communication to 91.108.4.200:443 blocked',
      'Shadow copies deletion attempted (VSS)',
    ],
    actions: ['Isolate Segment', 'Kill Process', 'Snapshot Backup', 'Deploy Patch'],
    timestamp: new Date(Date.now() - 32 * 60 * 1000),
  },
  {
    id: 'INC-2024-003',
    title: 'SWIFT Message Manipulation Attempt',
    severity: 'high',
    status: 'investigating',
    aiConfidence: 94,
    timeline: [
      { label: 'Alert Generated', time: '07:30:00', done: true },
      { label: 'AI Correlated', time: '07:30:02', done: true },
      { label: 'SOC Notified', time: '07:31:00', done: true },
      { label: 'Transaction Blocked', time: '07:31:30', done: false },
      { label: 'Case Created', time: '07:35:00', done: false },
    ],
    explanation: [
      'Unauthorized modification of SWIFT MT103 message fields',
      'Beneficiary account changed to offshore entity',
      'Access from compromised service account svc_swift_01',
      'Transaction value ₹24.8 Crore - flagged as outlier',
    ],
    actions: ['Halt SWIFT Transfer', 'Revoke Credentials', 'Alert RBI', 'Forensic Capture'],
    timestamp: new Date(Date.now() - 97 * 60 * 1000),
  },
  {
    id: 'INC-2024-004',
    title: 'Credential Stuffing Attack - Customer Portal',
    severity: 'high',
    status: 'open',
    aiConfidence: 89,
    timeline: [
      { label: 'Alert Generated', time: '06:15:22', done: true },
      { label: 'AI Correlated', time: '06:15:24', done: true },
      { label: 'SOC Notified', time: '06:16:00', done: false },
      { label: 'Transaction Blocked', time: '-', done: false },
      { label: 'Case Created', time: '-', done: false },
    ],
    explanation: [
      '12,847 failed login attempts in 10 minutes',
      'Distributed attack from 847 unique IPs',
      'Known credential list from dark web breach',
      '34 successful logins blocked before MFA',
    ],
    actions: ['Enable CAPTCHA', 'Block IP Ranges', 'Force Password Reset', 'Alert Users'],
    timestamp: new Date(Date.now() - 2.2 * 60 * 60 * 1000),
  },
];

// Security scores
export const securityScores = {
  overall: 73,
  cyber: 68,
  fraud: 81,
  quantum: 42,
};

// Quantum risk data
export const quantumRiskIndicators = [
  { label: 'Large Encrypted Data Transfers', score: 78, count: 12, trend: 'up' },
  { label: 'Repeated Archive Downloads', score: 45, count: 34, trend: 'up' },
  { label: 'Long-Term Encrypted Storage', score: 62, count: 8, trend: 'stable' },
  { label: 'Suspicious TLS 1.2 Downgrade', score: 89, count: 5, trend: 'up' },
  { label: 'Weak Crypto Algorithm (RSA-1024)', score: 95, count: 3, trend: 'critical' },
];

export const cryptoAlgorithms = [
  { algorithm: 'RSA-2048', status: 'vulnerable', risk: 85, recommendation: 'Migrate to CRYSTALS-Kyber' },
  { algorithm: 'AES-128', status: 'moderate', risk: 45, recommendation: 'Upgrade to AES-256' },
  { algorithm: 'SHA-256', status: 'safe', risk: 15, recommendation: 'No action needed' },
  { algorithm: 'ECDSA P-256', status: 'vulnerable', risk: 72, recommendation: 'Migrate to CRYSTALS-Dilithium' },
  { algorithm: 'TLS 1.2', status: 'moderate', risk: 55, recommendation: 'Force TLS 1.3' },
  { algorithm: 'MD5 (legacy)', status: 'critical', risk: 98, recommendation: 'Immediate deprecation required' },
];

// High risk customers
export const highRiskCustomers = [
  { name: 'Vikram Singh', score: 94, flags: ['Impossible Travel', 'Device Change', 'High Volume'], transactions: 47 },
  { name: 'Unknown User', score: 89, flags: ['New Account', 'Tor IP', 'Multiple Failed MFA'], transactions: 12 },
  { name: 'Priya Patel', score: 82, flags: ['Geo Anomaly', 'Unusual Hours'], transactions: 23 },
  { name: 'Rohit Verma', score: 78, flags: ['Credential Stuffing Target', 'Malware Signal'], transactions: 8 },
  { name: 'Ananya K.', score: 71, flags: ['Account Sharing', 'Velocity Check'], transactions: 31 },
];

// AI chat responses
export const aiResponses: Record<string, string[]> = {
  greeting: [
    "I'm SentinelAI, your AI-powered cybersecurity assistant. I can help you analyze threats, explain alerts, summarize incidents, and recommend actions. What would you like to investigate?",
  ],
  threat: [
    "Based on my analysis of the current threat landscape, I've identified 3 active attack campaigns targeting Indian banking infrastructure. The most severe involves a coordinated account takeover using credential-stuffed logins combined with SIM-swap attacks. I recommend enabling adaptive MFA immediately.",
    "I've detected a pattern consistent with an APT-29 (Cozy Bear) reconnaissance operation. The behavioral indicators include low-and-slow port scanning, LDAP enumeration, and encrypted C2 traffic matching known IOCs. Recommend isolating affected segments and engaging IR team.",
  ],
  fraud: [
    "Fraud analysis for today: 95 confirmed fraud cases (↑23% from yesterday), ₹2.4Cr in attempted fraudulent transfers. The primary vector is account takeover via social engineering (62%), followed by card-not-present fraud (28%). High-risk windows: 2AM-4AM and 11PM-1AM IST.",
    "My ML models flagged 387 suspicious transactions in the last hour. Key anomalies: unusual beneficiary patterns, velocity violations, and geographic impossibility. 12 cases have been automatically blocked. Want me to generate a detailed fraud report?",
  ],
  quantum: [
    "Quantum risk assessment: Your organization's encryption posture scores 42/100 - HIGH RISK. Critical finding: RSA-1024 still in use in 3 payment systems. ECDSA P-256 used in SWIFT integration is quantum-vulnerable. Recommend immediate post-quantum migration starting with CRYSTALS-Kyber for key encapsulation.",
    "Harvest Now Decrypt Later (HNDL) risk is ELEVATED. I've detected 12 instances of large encrypted data being exfiltrated in the past 30 days. If threat actors harvest this data now and decrypt when quantum computers become available, sensitive customer PII could be compromised.",
  ],
  report: [
    "I'll generate a comprehensive Executive Security Report. Summary: 95 fraud cases prevented (₹2.4Cr saved), 4 critical incidents actively investigated, 1,247 attacks blocked from Russia. Security posture: 73/100. Top recommendation: Implement zero-trust architecture and begin post-quantum migration. Shall I email this to the CISO?",
  ],
  default: [
    "Analyzing... I've processed your query against 2.4M threat indicators and 847 behavioral models. Based on current telemetry, I'd recommend reviewing the active incidents panel for prioritized action items. Shall I walk you through the highest priority items?",
    "I understand. Let me cross-reference this with our threat intelligence database. I'm seeing correlations with 3 recent incidents in our system. Would you like me to create a correlation map showing the attack chain?",
    "That's an important security question. Based on our AI analysis with 97.3% confidence, this aligns with known threat actor TTPs from our intelligence feed. Recommended actions have been queued. Would you like to proceed with automated remediation?",
  ],
};
