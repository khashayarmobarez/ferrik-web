// Ferrik — shared UI primitives. Ported from ferrik-shared.jsx; inline-styled
// to preserve the prototype design verbatim. Pure presentational components.

import type { CSSProperties, ReactNode } from "react";
import { FERRIK, FF } from "../../lib/ferrik-tokens";

type Dir = "right" | "left" | "up" | "down";

// === Logo ===
export function FerrikLogo({ size = 16, color = FERRIK.fg }: { size?: number; color?: string }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: size * 0.55,
      fontFamily: FF.display,
      letterSpacing: "0.16em",
      fontSize: size, color, textTransform: "uppercase",
      lineHeight: 1,
    }}>
      {/* Glyph: square outline + diagonal cut — references plate stock */}
      <div style={{
        width: size * 0.95, height: size * 0.95,
        position: "relative",
        border: `1.5px solid ${color}`,
      }}>
        <div style={{
          position: "absolute",
          top: "50%", left: "-1px", right: "-1px", height: 1.5,
          background: color,
          transform: "translateY(-50%) rotate(-30deg)",
        }} />
      </div>
      <span>Ferrik</span>
    </div>
  );
}

// === WhatsApp icon ===
export function WhatsAppGlyph({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.7-5.1A8 8 0 1 1 8.1 19.3L3 21z" />
      <path d="M8.8 9.5c.3-.7.7-.7 1-.7h.7c.2 0 .5 0 .8.6.3.7 1 2.3 1.1 2.4.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.5.5c-.1.2-.3.4-.1.7.2.4.9 1.5 2 2.4 1.4 1.1 2.5 1.5 2.9 1.7.4.2.6.1.8-.1.2-.2.9-1 1.1-1.4.2-.3.4-.3.7-.2.3.1 1.9.9 2.2 1.1.3.1.5.2.6.3.1.2.1 1-.3 1.9-.4 1-2.1 1.8-2.9 1.9-.7.1-1.7.1-2.7-.2-.6-.2-1.5-.5-2.5-1-4.3-1.9-7.2-6.2-7.4-6.5-.2-.3-1.7-2.3-1.7-4.5 0-2.1 1.1-3.1 1.5-3.6.4-.4.8-.5 1.1-.5h.7c.2 0 .5 0 .8.5.2.5.8 2 .9 2.2.1.2.1.4 0 .6l-.4.5-.3.4z" />
    </svg>
  );
}

// === Arrow glyph ===
export function Arrow({ dir = "right", size = 12, color = "currentColor", weight = 1.5 }: { dir?: Dir; size?: number; color?: string; weight?: number }) {
  const rotate = ({ right: 0, left: 180, up: -90, down: 90 } as Record<Dir, number>)[dir] || 0;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={weight} strokeLinecap="square" strokeLinejoin="miter" style={{ transform: `rotate(${rotate}deg)` }}>
      <line x1="3" y1="12" x2="21" y2="12" />
      <polyline points="14,5 21,12 14,19" />
    </svg>
  );
}

// === Section eyebrow ===
export function Eyebrow({ children, color = FERRIK.steelDim }: { children: ReactNode; color?: string }) {
  return (
    <div style={{
      fontFamily: FF.mono,
      fontSize: 10, letterSpacing: "0.24em",
      color, textTransform: "uppercase",
      display: "inline-flex", alignItems: "center", gap: 10,
    }}>
      <span style={{ width: 16, height: 1, background: color }} />
      {children}
    </div>
  );
}

// === WhatsApp primary CTA ===
export function WhatsAppCTA({
  children = "Order via WhatsApp",
  size = "lg",
  filled = true,
  style = {},
}: {
  children?: ReactNode;
  size?: "sm" | "md" | "lg";
  filled?: boolean;
  style?: CSSProperties;
}) {
  const pad = size === "sm" ? "12px 18px" : size === "md" ? "16px 22px" : "20px 28px";
  const fs  = size === "sm" ? 11 : size === "md" ? 12 : 13;
  return (
    <button
      style={{
        background: filled ? FERRIK.amber : "transparent",
        color: filled ? FERRIK.bg : FERRIK.amber,
        border: `1px solid ${FERRIK.amber}`,
        padding: pad,
        fontFamily: FF.mono,
        fontSize: fs,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        cursor: "pointer",
        borderRadius: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        fontWeight: 500,
        ...style,
      }}
    >
      <WhatsAppGlyph size={fs + 2} color={filled ? FERRIK.bg : FERRIK.amber} />
      <span>{children}</span>
    </button>
  );
}

// === Outline button (secondary) ===
export function OutlineButton({
  children,
  size = "md",
  style = {},
  onClick,
}: {
  children: ReactNode;
  size?: "sm" | "md";
  style?: CSSProperties;
  onClick?: () => void;
}) {
  const pad = size === "sm" ? "10px 16px" : "16px 24px";
  const fs  = size === "sm" ? 10 : 11;
  return (
    <button
      onClick={onClick}
      style={{
        background: "transparent",
        color: FERRIK.steel,
        border: `1px solid ${FERRIK.steelMute}`,
        padding: pad,
        fontFamily: FF.mono,
        fontSize: fs,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        cursor: "pointer",
        borderRadius: 0,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        ...style,
      }}
    >{children}</button>
  );
}

// === Product placeholder ===
// A "steel plate" preview: dark surface with a stylized silhouette and a
// monospace caption. Used everywhere we'd otherwise want a real photo.
export function ProductPlate({
  kind,
  caption = "PRODUCT SHOT",
  ratio = 1,
  tint = FERRIK.steel,
  showCaption = true,
}: {
  kind: string;
  caption?: string;
  ratio?: number;
  tint?: string;
  showCaption?: boolean;
}) {
  return (
    <div style={{
      width: "100%",
      aspectRatio: `${ratio} / 1`,
      background: `radial-gradient(ellipse at 30% 25%, ${FERRIK.surface2} 0%, ${FERRIK.surface} 50%, ${FERRIK.bg} 100%)`,
      position: "relative",
      overflow: "hidden",
    }}>
      {/* diagonal stripe overlay marks this as a placeholder */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `repeating-linear-gradient(-45deg, transparent 0 14px, rgba(196,196,196,0.04) 14px 15px)`,
        pointerEvents: "none",
      }} />
      {/* subtle vignette */}
      <div style={{
        position: "absolute", inset: 0,
        boxShadow: "inset 0 0 80px rgba(0,0,0,0.6)",
        pointerEvents: "none",
      }} />

      {/* Silhouette */}
      <div style={{ position: "absolute", inset: "15%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <ProductSilhouette kind={kind} color={tint} />
      </div>

      {/* corner ticks */}
      {(["tl", "tr", "bl", "br"] as const).map(p => (
        <div key={p} style={{
          position: "absolute", width: 10, height: 10,
          borderColor: FERRIK.steelMute, borderStyle: "solid", borderWidth: 0,
          ...(p === "tl" ? { top: 10, left: 10, borderTopWidth: 1, borderLeftWidth: 1 } : {}),
          ...(p === "tr" ? { top: 10, right: 10, borderTopWidth: 1, borderRightWidth: 1 } : {}),
          ...(p === "bl" ? { bottom: 10, left: 10, borderBottomWidth: 1, borderLeftWidth: 1 } : {}),
          ...(p === "br" ? { bottom: 10, right: 10, borderBottomWidth: 1, borderRightWidth: 1 } : {}),
        }} />
      ))}

      {showCaption && (
        <div style={{
          position: "absolute", bottom: 12, left: 14,
          fontFamily: FF.mono, fontSize: 9,
          color: FERRIK.steelMute, letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}>
          ⤵ {caption}
        </div>
      )}
    </div>
  );
}

// Abstract product silhouettes — primitive geometry only.
export function ProductSilhouette({ kind, color }: { kind: string; color: string }) {
  if (kind === "birdcrest") {
    return (
      <svg viewBox="-60 -60 120 130" width="66%" style={{ display: "block" }}>
        <path d="M-50 -52 L 50 -52 L 50 -8 Q 50 30 0 58 Q -50 30 -50 -8 Z" fill={color} />
        <path d="M-42 -44 L 42 -44 L 42 -8 Q 42 22 0 48 Q -42 22 -42 -8 Z" fill={FERRIK.bg} />
        <polygon points="-22,-34 -19,-26 -10,-26 -17,-21 -14,-13 -22,-18 -30,-13 -27,-21 -34,-26 -25,-26" fill={color} />
        <polygon points="0,-42 4,-30 16,-30 6,-23 10,-12 0,-19 -10,-12 -6,-23 -16,-30 -4,-30" fill={color} />
        <polygon points="22,-34 25,-26 34,-26 27,-21 30,-13 22,-18 14,-13 17,-21 10,-26 19,-26" fill={color} />
        <g transform="translate(0 14) scale(0.40)">
          <path d="M-44 5 L-30 -11 L-19 -9 L-9 -15 L-2 -28 L-10 -31 L 1 -48 L 9 -26 L 15 -37 L 20 -23 L 29 -33 L 30 -18 L 46 -20 L 37 -9 L 23 -10 L 17 -2 L 39 5 L 18 7 L 31 21 L 13 14 L 21 31 L 7 21 L 5 35 L-5 20 L-9 9 L-23 4 L-35 0 Z" fill={color} />
          <polygon points="-23,-9 -19,-5 -25,-5" fill={FERRIK.bg} />
        </g>
      </svg>
    );
  }
  if (kind === "shield") {
    return (
      <svg viewBox="-60 -60 120 130" width="60%" style={{ display: "block" }}>
        <path d="M-50 -52 L 50 -52 L 50 -8 Q 50 30 0 58 Q -50 30 -50 -8 Z" fill={color} />
        <path d="M-30 0 L 0 -22 L 30 0 L 22 8 L 0 -10 L -22 8 Z" fill={FERRIK.bg} />
        <polygon points="0,-44 4,-32 16,-32 6,-25 10,-14 0,-21 -10,-14 -6,-25 -16,-32 -4,-32" fill={FERRIK.bg} />
      </svg>
    );
  }
  if (kind === "scarf") {
    return (
      <svg viewBox="-110 -50 220 100" width="86%" style={{ display: "block" }}>
        <rect x="-90" y="-22" width="180" height="44" fill={color} />
        <rect x="-86" y="-14" width="172" height="4" fill={FERRIK.bg} />
        <rect x="-86" y="-2"  width="172" height="4" fill={FERRIK.bg} />
        <rect x="-86" y="10"  width="172" height="4" fill={FERRIK.bg} />
        {[-18, -9, 0, 9, 18].map(y => (
          <g key={y}>
            <rect x="-98" y={y - 2} width="8" height="4" fill={color} />
            <rect x="90"  y={y - 2} width="8" height="4" fill={color} />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "crest") {
    return (
      <svg viewBox="0 0 100 100" width="60%" style={{ display: "block" }}>
        <circle cx="50" cy="50" r="44" stroke={color} strokeWidth="3" fill="none" />
        <circle cx="50" cy="50" r="36" stroke={color} strokeWidth="1.5" fill="none" />
        <polygon points="50,22 56,42 78,42 60,54 66,74 50,62 34,74 40,54 22,42 44,42" fill={color} />
      </svg>
    );
  }
  if (kind === "bracket") {
    return (
      <svg viewBox="0 0 120 100" width="72%" style={{ display: "block" }}>
        <path d="M10 10 L 10 90 L 110 90 L 110 80 L 20 80 L 20 10 Z" fill={color} />
        <line x1="22" y1="22" x2="100" y2="78" stroke={FERRIK.bg} strokeWidth="3" />
      </svg>
    );
  }
  if (kind === "mashrabiya") {
    return (
      <svg viewBox="0 0 100 100" width="74%" style={{ display: "block" }}>
        <rect x="0" y="0" width="100" height="100" fill={color} />
        {[12, 37, 62, 87].map(cx => (
          [12, 37, 62, 87].map(cy => (
            <g key={`${cx}-${cy}`}>
              <rect x={cx - 6} y={cy - 6} width="12" height="12" fill={FERRIK.bg} />
              <rect x={cx - 2} y={cy - 12} width="4" height="24" fill={FERRIK.bg} />
              <rect x={cx - 12} y={cy - 2} width="24" height="4" fill={FERRIK.bg} />
            </g>
          ))
        ))}
      </svg>
    );
  }
  // default: simple plate
  return (
    <div style={{ width: "70%", height: "60%", background: color, opacity: 0.85 }} />
  );
}
