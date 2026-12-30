import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const HelloWorld: React.FC = () => {
  const frame = useCurrentFrame();

  // Movimiento suave de respiración y parpadeo
  const headY = Math.sin(frame / 12) * 3;
  const curtainScale = interpolate(frame, [20, 70], [0.25, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eyeScaleY = frame > 95 && frame < 102 ? 0.1 : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0e17', justifyContent: 'center', alignItems: 'center' }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Pared y luna */}
        <rect width="1080" height="1920" fill="#0d111c" />
        <rect x="620" y="280" width="320" height="440" rx="16" fill="#16213e" stroke="#05070c" strokeWidth="14" />
        <circle cx="820" cy="400" r="48" fill="#fef08a" />
        
        {/* Rejas ventana */}
        <line x1="780" y1="280" x2="780" y2="720" stroke="#05070c" strokeWidth="12" />
        <line x1="620" y1="500" x2="940" y2="500" stroke="#05070c" strokeWidth="12" />

        {/* Cortinas cerrándose */}
        <rect x="615" y="275" width={165 * curtainScale} height="450" fill="#1e293b" stroke="#05070c" strokeWidth="10" />
        <rect x={945 - 165 * curtainScale} y="275" width={165 * curtainScale} height="450" fill="#1e293b" stroke="#05070c" strokeWidth="10" />

        {/* Mesa y reloj 03:00 */}
        <rect x="640" y="1020" width="320" height="320" rx="12" fill="#1e1b18" stroke="#05070c" strokeWidth="14" />
        <rect x="680" y="920" width="220" height="100" rx="16" fill="#111827" stroke="#05070c" strokeWidth="12" />
        <text x="790" y="988" fill="#ef4444" fontSize="54" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
          03:00
        </text>

        {/* Personaje minimalista */}
        <g transform={`translate(0, ${headY})`}>
          {/* Cuerpo / Sudadera verde */}
          <path d="M 180 1450 Q 340 1120 500 1450 Z" fill="#14532d" stroke="#05070c" strokeWidth="14" />
          {/* Cabeza */}
          <circle cx="340" cy="1080" r="115" fill="#fed7aa" stroke="#05070c" strokeWidth="14" />
          {/* Gorro naranja */}
          <path d="M 225 1060 Q 340 900 455 1060 Z" fill="#c2410c" stroke="#05070c" strokeWidth="14" />
          <rect x="220" y="1035" width="240" height="38" rx="18" fill="#ea580c" stroke="#05070c" strokeWidth="12" />
          {/* Ojos */}
          <ellipse cx="360" cy="1100" rx="10" ry={12 * eyeScaleY} fill="#05070c" />
          <ellipse cx="410" cy="1100" rx="10" ry={12 * eyeScaleY} fill="#05070c" />
          {/* Boca */}
          <line x1="365" y1="1145" x2="405" y2="1145" stroke="#05070c" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* Celular iluminando */}
        <rect x="440" y="1230" width="60" height="110" rx="12" transform="rotate(-18 440 1230)" fill="#38bdf8" stroke="#05070c" strokeWidth="10" />
        {/* Cama */}
        <path d="M 0 1420 Q 450 1350 920 1550 L 920 1920 L 0 1920 Z" fill="#1e293b" stroke="#05070c" strokeWidth="16" />
      </svg>
    </AbsoluteFill>
  );
};
