import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SentinelAI - AI-Driven Cybersecurity Intelligence Platform",
  description: "AI-Driven Correlation of Cybersecurity Telemetry & Transactional Behaviour. Enterprise-grade banking cybersecurity powered by machine learning.",
  keywords: "cybersecurity, AI, threat detection, fraud prevention, banking security, SIEM, XDR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif", background: '#020617' }}>
        {children}
      </body>
    </html>
  );
}
