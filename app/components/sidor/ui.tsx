// Sidor — shared UI primitives. Inline-styled to match the ported prototype
// idiom (see AGENTS.md). Pure presentational components.

import type { CSSProperties, ReactNode } from "react";
import { SIDOR, FF } from "../../lib/sidor-tokens";
import { SITE } from "../../lib/site";

type Dir = "right" | "left" | "up" | "down";

// === Logo ===
// Glyph: square plate outline with an angular flame cut out of it — a fire
// pit seen head-on, laser-cut geometry only.
export function SidorLogo({ size = 16, color = SIDOR.fg }: { size?: number; color?: string }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: size * 0.55,
      fontFamily: FF.display,
      letterSpacing: "0.16em",
      fontSize: size, color, textTransform: "uppercase",
      lineHeight: 1,
    }}>
      <svg
        width={size * 0.95} height={size * 0.95} viewBox="0 0 24 24"
        fill="none" style={{ display: "block" }}
      >
        <rect x="1.5" y="1.5" width="21" height="21" stroke={color} strokeWidth="2.4" />
        {/* angular flame */}
        <path
          d="M12 5 L15.6 11 L13.4 11 L16.6 18.5 L7.4 18.5 L10.6 11 L8.4 11 Z"
          fill={color}
        />
      </svg>
      <span>Sidor</span>
    </div>
  );
}

// === Telegram icon (paper plane) ===
export function TelegramGlyph({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2 L11 13" />
      <path d="M22 2 L15 22 L11 13 L2 9 Z" />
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
export function Eyebrow({ children, color = SIDOR.steelDim }: { children: ReactNode; color?: string }) {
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

// === Telegram primary CTA ===
// A real link (not a dead button) — every order path goes through Telegram
// until online checkout lands. Pass `href` to deep-link with a product name
// (see telegramLink() in app/lib/site.ts).
export function TelegramCTA({
  children = "Order on Telegram",
  size = "lg",
  filled = true,
  href = SITE.telegram,
  style = {},
}: {
  children?: ReactNode;
  size?: "sm" | "md" | "lg";
  filled?: boolean;
  href?: string;
  style?: CSSProperties;
}) {
  const pad = size === "sm" ? "12px 18px" : size === "md" ? "16px 22px" : "20px 28px";
  const fs  = size === "sm" ? 11 : size === "md" ? 12 : 13;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        background: filled ? SIDOR.amber : "transparent",
        color: filled ? SIDOR.bg : SIDOR.amber,
        border: `1px solid ${SIDOR.amber}`,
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
        textDecoration: "none",
        ...style,
      }}
    >
      <TelegramGlyph size={fs + 2} color={filled ? SIDOR.bg : SIDOR.amber} />
      <span>{children}</span>
    </a>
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
        color: SIDOR.steel,
        border: `1px solid ${SIDOR.steelMute}`,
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
// monospace caption. Used everywhere we'd otherwise want a real photo —
// swap in real product photography as it becomes available.
export function ProductPlate({
  kind,
  caption = "PRODUCT SHOT",
  ratio = 1,
  tint = SIDOR.steel,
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
      background: `radial-gradient(ellipse at 30% 25%, ${SIDOR.surface2} 0%, ${SIDOR.surface} 50%, ${SIDOR.bg} 100%)`,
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
          borderColor: SIDOR.steelMute, borderStyle: "solid", borderWidth: 0,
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
          color: SIDOR.steelMute, letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}>
          ⤵ {caption}
        </div>
      )}
    </div>
  );
}

// Abstract product silhouettes — primitive laser-cut geometry only.
// Kinds match app/lib/products.ts (royalflush / hexagon / portable).
export function ProductSilhouette({ kind, color }: { kind: string; color: string }) {
  if (kind === "royalflush") {
    // Tapered pit bowl, fanned playing cards cut from the face, ember flames
    // licking over the rim.
    return (
      <svg viewBox="0 0 120 110" width="72%" style={{ display: "block" }}>
        {/* flames above the rim */}
        <polygon points="42,32 48,14 54,32" fill={SIDOR.ember} opacity="0.9" />
        <polygon points="56,32 62,8 68,32" fill={SIDOR.ember} />
        <polygon points="70,32 76,18 82,32" fill={SIDOR.ember} opacity="0.9" />
        {/* pit bowl */}
        <path d="M12 34 L108 34 L96 92 L24 92 Z" fill={color} />
        {/* fanned cards cut out of the face */}
        <g fill={SIDOR.bg}>
          <rect x="36" y="48" width="15" height="24" transform="rotate(-18 43.5 60)" />
          <rect x="47" y="45" width="15" height="24" transform="rotate(-6 54.5 57)" />
          <rect x="58" y="45" width="15" height="24" transform="rotate(6 65.5 57)" />
          <rect x="69" y="48" width="15" height="24" transform="rotate(18 76.5 60)" />
        </g>
        {/* diamond pip on the centre card */}
        <polygon points="62,50 66,56 62,62 58,56" fill={color} />
        {/* legs */}
        <rect x="26" y="92" width="8" height="8" fill={color} />
        <rect x="86" y="92" width="8" height="8" fill={color} />
      </svg>
    );
  }
  if (kind === "hexagon") {
    // Hexagonal pit, face-on: outer shell, inner wall, vent slots at the base.
    return (
      <svg viewBox="-60 -60 120 120" width="64%" style={{ display: "block" }}>
        <polygon
          points="-26,-45 26,-45 52,0 26,45 -26,45 -52,0"
          stroke={color} strokeWidth="3.5" fill="none"
        />
        <polygon
          points="-19,-33 19,-33 38,0 19,33 -19,33 -38,0"
          stroke={color} strokeWidth="1.5" fill="none"
        />
        {/* ember core */}
        <polygon points="0,-16 9,-1 4,-1 12,17 -12,17 -4,-1 -9,-1" fill={SIDOR.ember} />
        {/* vent slots */}
        <g fill={color}>
          <rect x="-24" y="26" width="10" height="4" />
          <rect x="-5"  y="26" width="10" height="4" />
          <rect x="14"  y="26" width="10" height="4" />
        </g>
      </svg>
    );
  }
  if (kind === "portable") {
    // Side profile: grill tray on crossed flat-pack legs, skewer above.
    return (
      <svg viewBox="0 0 140 110" width="80%" style={{ display: "block" }}>
        {/* skewer */}
        <line x1="18" y1="18" x2="122" y2="18" stroke={color} strokeWidth="3" />
        <polygon points="122,14 132,18 122,22" fill={color} />
        {/* grill bars */}
        <g stroke={color} strokeWidth="3">
          {[34, 46, 58, 70, 82, 94, 106].map(x => (
            <line key={x} x1={x} y1="30" x2={x} y2="40" />
          ))}
        </g>
        {/* tray */}
        <rect x="22" y="40" width="96" height="10" fill={color} />
        {/* ember glow inside the tray */}
        <rect x="30" y="43" width="80" height="4" fill={SIDOR.ember} opacity="0.85" />
        {/* crossed flat-pack legs */}
        <g stroke={color} strokeWidth="6" strokeLinecap="square">
          <line x1="34" y1="50" x2="104" y2="96" />
          <line x1="106" y1="50" x2="36" y2="96" />
        </g>
      </svg>
    );
  }
  // default: simple plate
  return (
    <div style={{ width: "70%", height: "60%", background: color, opacity: 0.85 }} />
  );
}
