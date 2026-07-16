'use client';

import React from 'react';
import { ComposableMap, Geographies, Geography, Marker, Line } from 'react-simple-maps';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface Origin {
  lat: number;
  lng: number;
  country: string;
  attacks: number;
  intensity: 'critical' | 'high' | 'medium' | 'low';
}

interface WorldMapProps {
  attackOrigins: Origin[];
  sevColors: Record<string, string>;
}

const targetCoords: [number, number] = [78.9629, 20.5937]; // India [lng, lat]

export default function WorldMap({ attackOrigins, sevColors }: WorldMapProps) {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '300px', position: 'relative' }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 120,
          center: [20, 20]
        }}
        width={800}
        height={360}
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="rgba(14,165,233,0.08)"
                stroke="rgba(14,165,233,0.2)"
                strokeWidth={0.5}
                style={{
                  default: { outline: 'none' },
                  hover: { fill: 'rgba(14,165,233,0.15)', outline: 'none' },
                  pressed: { outline: 'none' },
                }}
              />
            ))
          }
        </Geographies>

        {attackOrigins.map((origin, i) => {
          const color = sevColors[origin.intensity] || '#0ea5e9';
          const originCoords: [number, number] = [origin.lng, origin.lat];
          return (
            <g key={i}>
              <Line
                from={originCoords}
                to={targetCoords}
                stroke={color}
                strokeWidth={1.5}
                strokeLinecap="round"
                style={{
                  strokeDasharray: '4 4',
                  animation: 'threat-flow 3s linear infinite',
                  opacity: 0.6
                }}
              />
              <Marker coordinates={originCoords}>
                <circle r={3} fill={color} filter="url(#glow)" />
                <circle r={8} fill="none" stroke={color} strokeWidth={1} opacity={0.5} className="animate-ping" />
                <text 
                  textAnchor="middle" 
                  y={15} 
                  style={{ 
                    fontFamily: "system-ui", 
                    fill: color, 
                    fontSize: "8px", 
                    fontWeight: "bold",
                    textShadow: "0px 0px 4px rgba(0,0,0,0.8)" 
                  }}
                >
                  {origin.country}
                </text>
              </Marker>
            </g>
          );
        })}

        <Marker coordinates={targetCoords}>
          <circle r={4} fill="#0ea5e9" filter="url(#glow)" />
          <circle r={12} fill="none" stroke="#0ea5e9" strokeWidth={1} opacity={0.5} className="animate-ping" />
          <text 
            textAnchor="middle" 
            y={-12} 
            style={{ 
              fontFamily: "system-ui", 
              fill: "#38bdf8", 
              fontSize: "10px", 
              fontWeight: "bold",
              textShadow: "0px 0px 4px rgba(0,0,0,0.8)" 
            }}
          >
            TARGET
          </text>
        </Marker>
      </ComposableMap>
    </div>
  );
}
