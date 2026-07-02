// Sidor — static SVG fire-pit renderer. Mirrors the 3D shapes in
// steel-builders.ts; use wherever WebGL would be overkill (grids, lists,
// future product pages). Kinds match app/lib/products.ts.

import { SIDOR } from "../../lib/sidor-tokens";

export function SteelObjectStatic({ kind, size = 200 }: { kind: string; size?: number }) {
  const stroke = SIDOR.steel;

  if (kind === "royalflush") {
    // Tapered pit, fanned five-card hand cut through the face, ember glow.
    return (
      <svg width={size} height={size} viewBox="0 0 120 120">
        {/* flames over the rim */}
        <polygon points="46,38 52,20 58,38" fill={SIDOR.ember} opacity="0.9" />
        <polygon points="58,38 64,14 70,38" fill={SIDOR.ember} />
        {/* pit walls */}
        <path d="M14 40 L106 40 L94 98 L26 98 Z" stroke={stroke} strokeWidth="3" fill="none" />
        {/* fanned cards */}
        <g fill={stroke}>
          <rect x="38" y="56" width="14" height="22" transform="rotate(-18 45 67)" />
          <rect x="49" y="53" width="14" height="22" transform="rotate(-6 56 64)" />
          <rect x="60" y="53" width="14" height="22" transform="rotate(6 67 64)" />
          <rect x="71" y="56" width="14" height="22" transform="rotate(18 78 67)" />
        </g>
        {/* diamond pips */}
        <polygon points="60,44 64,50 60,56 56,50" fill={stroke} />
        {/* legs */}
        <rect x="28" y="98" width="7" height="8" fill={stroke} />
        <rect x="85" y="98" width="7" height="8" fill={stroke} />
      </svg>
    );
  }
  if (kind === "hexagon") {
    // Hexagonal prism pit with the Sidor flame cut through each face.
    return (
      <svg width={size} height={size} viewBox="-60 -60 120 120">
        <polygon
          points="-27,-47 27,-47 54,0 27,47 -27,47 -54,0"
          stroke={stroke} strokeWidth="3" fill="none"
        />
        <polygon
          points="-20,-34 20,-34 39,0 20,34 -20,34 -39,0"
          stroke={stroke} strokeWidth="1.5" fill="none"
        />
        {/* ember flame core */}
        <polygon points="0,-18 10,-2 4,-2 13,19 -13,19 -4,-2 -10,-2" fill={SIDOR.ember} />
        {/* vent slots */}
        <g fill={stroke}>
          <rect x="-25" y="27" width="11" height="4" />
          <rect x="-5"  y="27" width="11" height="4" />
          <rect x="15"  y="27" width="11" height="4" />
        </g>
      </svg>
    );
  }
  if (kind === "portable") {
    // Side profile: vented grill tray on crossed flat-pack legs.
    return (
      <svg width={size} height={size} viewBox="0 0 140 120">
        {/* grill bars */}
        <g stroke={stroke} strokeWidth="3">
          {[36, 48, 60, 72, 84, 96, 108].map(x => (
            <line key={x} x1={x} y1="30" x2={x} y2="42" />
          ))}
        </g>
        {/* tray with ember line */}
        <rect x="22" y="42" width="96" height="12" stroke={stroke} strokeWidth="3" fill="none" />
        <rect x="30" y="46" width="80" height="4" fill={SIDOR.ember} opacity="0.85" />
        {/* vent slots on the tray face */}
        <g fill={stroke}>
          <rect x="38" y="48" width="12" height="3" />
          <rect x="64" y="48" width="12" height="3" />
          <rect x="90" y="48" width="12" height="3" />
        </g>
        {/* crossed legs */}
        <g stroke={stroke} strokeWidth="6" strokeLinecap="square">
          <line x1="36" y1="54" x2="104" y2="104" />
          <line x1="104" y1="54" x2="36" y2="104" />
        </g>
      </svg>
    );
  }
  return null;
}
