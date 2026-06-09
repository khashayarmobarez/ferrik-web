// Ferrik — static SVG steel-object renderer. Ported from ferrik-3d.jsx.
// Mirrors the 3D shapes; used in the "Four lines" grid where WebGL would be
// overkill.

import { FERRIK } from "../../lib/ferrik-tokens";

export function SteelObjectStatic({ kind, size = 200 }: { kind: string; size?: number }) {
  const stroke = FERRIK.steel;

  if (kind === "birdcrest") {
    return (
      <svg width={size} height={size} viewBox="-60 -60 120 130">
        <path d="M-50 -52 L 50 -52 L 50 -8 Q 50 30 0 58 Q -50 30 -50 -8 Z" stroke={stroke} strokeWidth="3" fill="none" />
        <polygon points="-22,-40 -19,-32 -10,-32 -17,-27 -14,-19 -22,-24 -30,-19 -27,-27 -34,-32 -25,-32" fill={stroke} />
        <polygon points="0,-48 4,-36 16,-36 6,-29 10,-18 0,-25 -10,-18 -6,-29 -16,-36 -4,-36" fill={stroke} />
        <polygon points="22,-40 25,-32 34,-32 27,-27 30,-19 22,-24 14,-19 17,-27 10,-32 19,-32" fill={stroke} />
        {/* angular geometric eagle */}
        <g transform="translate(0 10) scale(0.40)">
          <path d="M-44 5 L-30 -11 L-19 -9 L-9 -15 L-2 -28 L-10 -31 L 1 -48 L 9 -26 L 15 -37 L 20 -23 L 29 -33 L 30 -18 L 46 -20 L 37 -9 L 23 -10 L 17 -2 L 39 5 L 18 7 L 31 21 L 13 14 L 21 31 L 7 21 L 5 35 L-5 20 L-9 9 L-23 4 L-35 0 Z" fill={stroke} />
          <polygon points="-23,-9 -19,-5 -25,-5" fill={FERRIK.surface} />
        </g>
      </svg>
    );
  }
  if (kind === "shield") {
    return (
      <svg width={size} height={size} viewBox="-60 -60 120 130">
        <path d="M-50 -52 L 50 -52 L 50 -8 Q 50 30 0 58 Q -50 30 -50 -8 Z" stroke={stroke} strokeWidth="3" fill="none" />
        <path d="M-32 0 L 0 -20 L 32 0 L 24 6 L 0 -10 L -24 6 Z" fill={stroke} />
        <polygon points="0,-44 4,-32 16,-32 6,-25 10,-14 0,-21 -10,-14 -6,-25 -16,-32 -4,-32" fill={stroke} />
      </svg>
    );
  }
  if (kind === "scarf") {
    return (
      <svg width={size} height={size} viewBox="-110 -50 220 100">
        <rect x="-90" y="-22" width="180" height="44" fill={stroke} />
        <rect x="-86" y="-14" width="172" height="4" fill={FERRIK.surface2} />
        <rect x="-86" y="-2"  width="172" height="4" fill={FERRIK.surface2} />
        <rect x="-86" y="10"  width="172" height="4" fill={FERRIK.surface2} />
        {[-18, -9, 0, 9, 18].map(y => (
          <g key={y}>
            <rect x="-98" y={y - 2} width="8" height="4" fill={stroke} />
            <rect x="90"  y={y - 2} width="8" height="4" fill={stroke} />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "crest") {
    return (
      <svg width={size} height={size} viewBox="-60 -60 120 120">
        <circle r="54" stroke={stroke} strokeWidth="3" fill={FERRIK.surface2} />
        <circle r="42" stroke={stroke} strokeWidth="1.5" fill="none" />
        <polygon points="0,-36 8,-8 36,-8 14,8 22,36 0,20 -22,36 -14,8 -36,-8 -8,-8" fill={stroke} />
      </svg>
    );
  }
  if (kind === "bracket") {
    return (
      <svg width={size} height={size} viewBox="-60 -60 120 120">
        <path d="M-55 -55 L -35 -55 L -35 35 L 55 35 L 55 55 L -55 55 Z" fill={stroke} />
        <path d="M-35 -55 L 55 35 L -35 35 Z" fill={stroke} opacity="0.65" />
      </svg>
    );
  }
  if (kind === "mashrabiya") {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120">
        <rect x="0" y="0" width="120" height="120" fill={stroke} />
        {[15, 45, 75, 105].map(cx => [15, 45, 75, 105].map(cy => (
          <g key={`${cx}-${cy}`}>
            <rect x={cx - 3} y={cy - 9} width="6" height="18" fill={FERRIK.amber} />
            <rect x={cx - 9} y={cy - 3} width="18" height="6" fill={FERRIK.amber} />
          </g>
        )))}
      </svg>
    );
  }
  return null;
}
