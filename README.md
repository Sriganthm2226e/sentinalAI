# 🛡️ SentinelAI — AI-Driven Cybersecurity & Transactional Threat Intelligence Platform

SentinelAI is an enterprise-grade threat intelligence and transaction risk analysis dashboard. It acts as a unified SIEM (Security Information and Event Management) and XDR (Extended Detection and Response) platform, combining real-time cybersecurity telemetry correlation with advanced transaction behavior monitoring. 

Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4, the application is designed around a dark-mode cyberpunk theme utilizing premium glassmorphism, responsive visual graphs, and live simulated telemetry feeds.

---

## 🚀 Getting Started

Follow these steps to set up, install, and run SentinelAI locally.

### Prerequisites

- **Node.js**: Version 18.x or higher is recommended.
- **npm** (comes with Node.js) or any equivalent package manager (Yarn, pnpm, Bun).

### Installation

1. Clone or navigate to the repository directory:
   ```bash
   cd SentinalAI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Project

- **Development Mode**: Run the local development server with hot-reloading:
  ```bash
  npm run dev
  ```
  Once started, open [http://localhost:3000](http://localhost:3000) in your web browser.

- **Production Build**: Generate an optimized production bundle:
  ```bash
  npm run build
  ```

- **Production Run**: Start the production server after building:
  ```bash
  npm run start
  ```

- **Linting**: Check code style and formatting:
  ```bash
  npm run lint
  ```

---

## 🔐 Demo Credentials

SentinelAI includes a secure, animated authentication gateway. You can use the following credentials to access the internal dashboard:

* **Email Address**: `sriganthm2006@gmail.com` (or `sriganthm2006@gmai.com`)
* **Password**: `sriganth-m9@2006`

---

## 📁 Project Structure

Below is an overview of the directory layout and files inside the `src` folder:

```text
SentinalAI/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx        # The main SentinelAI dashboard workspace containing all sub-panels
│   │   ├── login/
│   │   │   └── page.tsx        # Secure authentication screen featuring custom particle animations & input validations
│   │   ├── favicon.ico         # App favicon
│   │   ├── globals.css         # Tailwind v4 directives, color system variables, glassmorphism tokens, and keyframe animations
│   │   ├── layout.tsx          # Root HTML layout configuring fonts (Inter & JetBrains Mono), theme, and page meta tags
│   │   └── page.tsx            # Landing page showcasing platform features, tech stack, and ingestion workflow
│   ├── components/
│   │   └── WorldMap.tsx        # Interactive SVG map rendering live threat origins and data flow lines towards the target (India)
│   ├── data/
│   │   └── mock.ts             # In-memory mock data engines generating transactional feeds, incidents, radar plots, and security scores
│   └── lib/
│   │   └── utils.ts            # High-utility helper functions mapping risk statuses, formatting currencies, and styling severities
│   ...
├── package.json                # Project dependencies, dev-dependencies, scripts, and build metadata
├── tsconfig.json               # TypeScript compilation settings
├── next.config.ts              # Next.js platform configuration
└── README.md                   # Project documentation (this file)
```

---

## 🛠️ Technology Stack

The platform leverages a modern front-end stack tailored for data-dense, animated, and highly performant dashboard rendering:

* **Framework**: [Next.js 16 (App Router)](https://nextjs.org/) for optimized layouts, client-side routing, and static generation.
* **Language**: [TypeScript](https://www.typescriptlang.org/) for end-to-end type safety across components and mock datasets.
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with native CSS variable mappings, coupled with custom utilities like `clsx` and `tailwind-merge` for class resolution.
* **State & Animation**: [Framer Motion](https://www.framer.com/motion/) for fluid transitions, layout morphing, and interactive components.
* **Data Visualization**:
  * [Recharts](https://recharts.org/): Powering lines, bars, radars, and area graphs for real-time telemetry representation.
  * [React Flow](https://reactflow.dev/): Powering the Graph Neural Network (GNN) threat correlation visualization.
  * [React Simple Maps](https://www.react-simple-maps.com/): Drawing high-performance vector-based map layers for interactive threat vector targeting.

---

## 💻 Functional Modules

SentinelAI organizes cybersecurity logic into a series of visual modules within the dashboard:

### 1. Dashboard Overview
Provides instant access to security counters, aggregate stats, and live telemetry ticks:
* **Live Threats**: Live-incrementing counter showing active attack attempts.
* **Blocked Attacks**: Total count of intercepted threats.
* **Fraud Saved**: Cumulative currency tracker showing intercepted theft amounts formatted in Lakhs/Crores (₹).
* **Uptime Rating**: Live health status of cloud networks (99.98%).

### 2. AI Correlation Engine
Visualizes complex threat paths using a node-graph interface built with `React Flow`. It demonstrates how the AI correlates disjointed actions (e.g., initial access, lateral movement, data exfiltration) into a single attack chain. Clicking a node opens an explainable AI sidebar highlighting the rationale, security confidence rating, and recommended defense actions.

### 3. Live Transaction Monitor
Tracks monetary activities in real-time. Features include:
* Auto-generated transaction IDs, session IDs, and amounts.
* Dynamic status tags (`Safe`, `Suspicious`, `Fraud`, `Blocked`).
* Detail inspector pane for every transaction showing IP details, SIM status (e.g., SIM-swap check), impossible travel distance, and card authorization details.

### 4. Cyber Telemetry Panel
A multi-tabbed stream analyzing security event logs from:
* Firewall (🔥)
* IDS / IPS Alert (🚨)
* SIEM Systems (📊)
* Endpoints (💻)
* DNS Lookups (🌐)
* Auth Logs (🔐)
* VPN Gateways (🔒)
* Cloud Environments (☁️)

### 5. Fraud Detection Panel
Compares active session metrics against behavioral baselines. Includes a Radar Chart showcasing anomalies across parameters like transaction velocity, device mismatch, IP hops, and biometric variations.

### 6. Quantum Risk Monitor
Assesses and mitigates Harvest-Now-Decrypt-Later (HNDL) threats by scanning for cryptographic vulnerabilities:
* Maps high-risk algorithms (e.g., RSA-2048, Triple DES).
* Provides steps and progress toward Post-Quantum Cryptography (PQC) standards (e.g., Kyber, Dilithium).

### 7. Interactive Threat Map
A global geographic overview using `WorldMap.tsx` to display real-time network streams targeting central nodes (marked at the coordinates of India). Features customized SVG flow lines with running dash arrays to denote traffic flow.

### 8. Incident Response & Compliance
* **IR Panel**: Instant action items for SOC analyst alerts (IP Isolation, Session Termination, Token Revocation, HSM Triggering).
* **Audit & Reports**: Automatic PDF audit builders targeting regulatory frameworks like RBI guidelines, SEBI circulars, PCI-DSS, and ISO 27001.

### 9. AI Chat Assistant
A floating interactive AI drawer pre-loaded with quick actions (e.g., "Analyze current vector", "Generate RBI report"). Provides real-time contextual feedback about system security postures.

---

## 🎨 Visual System & Styling Guide

All custom colors and effects are defined as CSS variables inside [globals.css](file:///c:/Users/Asus/Desktop/SentinalAI/src/app/globals.css):

### Core Aesthetics

* **Glassmorphism**: 
  - `.glass`: Mild transparency with back-drop filter blur (20px).
  - `.glass-strong`: Solid card structure with 30px backdrop-filter blur.
* **Glow Filters**: Applied using CSS filter drop-shadows to mock active cyber interfaces:
  - `--glow-blue`, `--glow-cyan`, `--glow-purple`
* **Custom Animations**:
  - `radar-sweep`: Controls the login screen orbiters and radar sweeps.
  - `threat-flow`: Controls dash offset movement on the world map.
  - `scanline`: Translates vertical green scan lines over high-security dashboards.
  - `float`: Renders slow floating animations for decorative security shields.
  - `stream`: Simulates descending digital rain representing raw security streams.
