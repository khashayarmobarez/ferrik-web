"use client";

// Ferrik — homepage. Ported from ferrik-pages.jsx (v2, bird-crest lead).
// Inline-styled to preserve the prototype design. The prototype drove layout
// from a fixed `vp` prop because it ran inside fixed-width artboards; here a
// `useViewport()` hook picks mobile/desktop from the real viewport width.

import { useEffect, useState } from "react";
import { FERRIK, FF } from "../../lib/ferrik-tokens";
import {
  FerrikLogo, Arrow, Eyebrow, WhatsAppCTA, OutlineButton,
} from "./ui";
import { SteelObjectStatic } from "./SteelObjectStatic";
import { SteelScene } from "./SteelScene";

type VP = "mobile" | "desktop";

interface Slide {
  kind: string;
  eyebrow: string;
  title: string;
  desc: string;
  spec: string;
}

// v2 slideshow content — leads with the heraldic bird crest.
const SLIDES: Slide[] = [
  {
    kind: "birdcrest",
    eyebrow: "01 / Crests",
    title: "Sharp\nwings.",
    desc: "An angular geometric eagle in profile, swept across a steel shield — stars in the chief, chevron wings and talons cut in flat planes. Generic stock heraldry, ready to be cut to your own club’s mark on commission.",
    spec: "TYPE · WALL CREST",
  },
  {
    kind: "shield",
    eyebrow: "02 / Crests",
    title: "Your club,\ncut in steel.",
    desc: "Heraldic shields and supporter marks — traced from the crest you send us and extruded in 6 mm cold-rolled plate.",
    spec: "TYPE · WALL CREST",
  },
  {
    kind: "scarf",
    eyebrow: "03 / Scarves",
    title: "Match-day,\nin metal.",
    desc: "Your bar scarf rendered as a steel banner. Engraved stripes, chapter name, year founded — all to spec.",
    spec: "TYPE · STEEL BANNER",
  },
  {
    kind: "crest",
    eyebrow: "04 / Badges",
    title: "Disc badges,\nfor the wall.",
    desc: "Round 40 cm badges, brushed or powder-coated, drilled and ready to hang above the bar.",
    spec: "TYPE · ROUND BADGE",
  },
];

// Picks 'mobile' below 768px, 'desktop' otherwise. Defaults to 'desktop' for
// SSR / first paint, then corrects on mount.
function useViewport(): VP {
  const [vp, setVp] = useState<VP>("desktop");
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setVp(mq.matches ? "mobile" : "desktop");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return vp;
}

// ---------------------------------------------------------------------------
// CHROME — top nav, footer
// ---------------------------------------------------------------------------

function TopNav({ vp = "desktop", active = "home" }: { vp?: VP; active?: string }) {
  const isMobile = vp === "mobile";
  return (
    <header style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: isMobile ? "18px 20px" : "28px 56px",
      borderBottom: `1px solid ${FERRIK.line}`,
      position: "relative", zIndex: 5,
      background: FERRIK.bg,
    }}>
      <FerrikLogo size={isMobile ? 13 : 16} />
      {!isMobile && (
        <nav style={{
          display: "flex", gap: 32,
          fontFamily: FF.mono, fontSize: 11, letterSpacing: "0.22em",
          color: FERRIK.fgMute, textTransform: "uppercase",
        }}>
          <a style={{ color: active === "lines" ? FERRIK.fg : FERRIK.fgMute, textDecoration: "none" }}>Lines</a>
          <a style={{ color: active === "studio" ? FERRIK.fg : FERRIK.fgMute, textDecoration: "none" }}>Studio</a>
          <a style={{ color: active === "process" ? FERRIK.fg : FERRIK.fgMute, textDecoration: "none" }}>Process</a>
          <a style={{ color: active === "contact" ? FERRIK.fg : FERRIK.fgMute, textDecoration: "none" }}>Contact</a>
        </nav>
      )}
      <div style={{
        display: "flex", gap: 14, alignItems: "center",
        fontFamily: FF.mono, fontSize: isMobile ? 9 : 10,
        letterSpacing: "0.22em", color: FERRIK.fgMute, textTransform: "uppercase",
      }}>
        <span style={{ fontFamily: "var(--font-vazirmatn), sans-serif" }}>EN · فا</span>
        {isMobile ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ width: 18, height: 1, background: FERRIK.fg }} />
            <span style={{ width: 18, height: 1, background: FERRIK.fg }} />
          </div>
        ) : (
          <a style={{ color: FERRIK.amber, borderLeft: `1px solid ${FERRIK.line}`, paddingLeft: 16, textDecoration: "none" }}>
            WhatsApp
          </a>
        )}
      </div>
    </header>
  );
}

function FooterCol({ title, items, small = false }: { title: string; items: string[]; small?: boolean }) {
  return (
    <div>
      <div style={{
        fontFamily: FF.mono, fontSize: small ? 9 : 10,
        letterSpacing: "0.24em", color: FERRIK.amber, textTransform: "uppercase",
        marginBottom: 14,
      }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: small ? 8 : 10 }}>
        {items.map(it => (
          <span key={it} style={{
            fontFamily: FF.body, fontSize: small ? 12 : 13,
            color: FERRIK.fg, cursor: "pointer",
          }}>{it}</span>
        ))}
      </div>
    </div>
  );
}

function Footer({ vp = "desktop" }: { vp?: VP }) {
  const isMobile = vp === "mobile";
  return (
    <footer style={{
      borderTop: `1px solid ${FERRIK.line}`,
      padding: isMobile ? "40px 20px 32px" : "64px 56px 40px",
      background: FERRIK.bg,
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr 1fr 1fr",
        gap: isMobile ? 32 : 48,
        paddingBottom: isMobile ? 32 : 56,
        borderBottom: `1px solid ${FERRIK.line}`,
      }}>
        <div>
          <FerrikLogo size={isMobile ? 14 : 18} />
          <p style={{
            marginTop: 18, fontFamily: FF.body,
            fontSize: isMobile ? 12 : 13, lineHeight: 1.65,
            color: FERRIK.fgMute, maxWidth: 340,
          }}>
            A laser-cutting studio in Iran, producing steel fan art for
            European football supporters. Bring us your crest — we cut, finish,
            and ship. One plate at a time.
          </p>
        </div>
        {!isMobile && (
          <>
            <FooterCol title="Lines" items={["Crests", "Scarves", "Badges", "Supporting"]} />
            <FooterCol title="Studio" items={["About", "Materials", "Process", "Press"]} />
            <FooterCol title="Reach" items={["WhatsApp", "Email", "Instagram", "Visit"]} />
          </>
        )}
        {isMobile && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <FooterCol title="Lines" items={["Crests", "Scarves", "Badges", "Supporting"]} small />
            <FooterCol title="Reach" items={["WhatsApp", "Email", "Instagram"]} small />
          </div>
        )}
      </div>
      <div style={{
        marginTop: 24,
        display: "flex", justifyContent: "space-between",
        fontFamily: FF.mono, fontSize: isMobile ? 9 : 10,
        letterSpacing: "0.22em", textTransform: "uppercase", color: FERRIK.steelMute,
        flexWrap: "wrap", gap: 12,
      }}>
        <span>© Ferrik 2026 · Tehran, IR</span>
        <span>Made to order · 7–14 days</span>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// SLIDESHOW PIECES
// ---------------------------------------------------------------------------

function SlideArrowBtn({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === "left" ? "Previous slide" : "Next slide"}
      style={{
        width: 48, height: 48,
        background: "transparent",
        border: `1px solid ${FERRIK.steelMute}`,
        cursor: "pointer", borderRadius: 0,
        color: FERRIK.fg,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        padding: 0,
      }}
    >
      <Arrow dir={dir} size={14} />
    </button>
  );
}

function LineCard({ slide, index, mobile }: { slide: Slide; index: number; mobile: boolean }) {
  const labels = ["Crests", "Scarves", "Badges", "Supporting"];
  const counts = ["14 pieces", "9 pieces", "11 pieces", "12 pieces"];
  return (
    <div style={{
      background: FERRIK.surface,
      border: `1px solid ${FERRIK.line}`,
      padding: mobile ? "16px 16px 18px" : "24px 24px 28px",
      cursor: "pointer",
      position: "relative",
    }}>
      <div style={{
        fontFamily: FF.mono, fontSize: 9,
        color: FERRIK.steelMute, letterSpacing: "0.22em",
        textTransform: "uppercase",
        display: "flex", justifyContent: "space-between",
      }}>
        <span>0{index + 1}</span>
        <span>{counts[index]}</span>
      </div>
      <div style={{
        margin: mobile ? "24px 0 20px" : "40px 0 36px",
        display: "flex", alignItems: "center", justifyContent: "center",
        minHeight: mobile ? 96 : 140,
      }}>
        <SteelObjectStatic kind={slide.kind} size={mobile ? 90 : 130} />
      </div>
      <div style={{
        fontFamily: FF.display,
        fontSize: mobile ? 20 : 28,
        textTransform: "uppercase", letterSpacing: "0.01em",
        color: FERRIK.fg,
      }}>{labels[index]}</div>
      <div style={{
        marginTop: mobile ? 12 : 16, paddingTop: mobile ? 10 : 14,
        borderTop: `1px solid ${FERRIK.line}`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontFamily: FF.mono, fontSize: mobile ? 9 : 10,
        color: FERRIK.steelDim, letterSpacing: "0.18em", textTransform: "uppercase",
      }}>
        <span>From €120</span>
        <Arrow size={mobile ? 9 : 10} color={FERRIK.steel} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HOMEPAGE
// ---------------------------------------------------------------------------

export default function Homepage() {
  const vp = useViewport();
  const isMobile = vp === "mobile";
  const [idx, setIdx] = useState(0);
  const slide = SLIDES[idx];

  const advance = (delta: number) => setIdx(i => (i + delta + SLIDES.length) % SLIDES.length);

  return (
    <div style={{
      width: "100%",
      background: FERRIK.bg, color: FERRIK.fg,
      fontFamily: FF.body, overflow: "hidden",
    }}>
      <TopNav vp={vp} active="home" />

      {/* HERO SLIDESHOW */}
      <section style={{
        position: "relative",
        minHeight: isMobile ? 740 : 820,
        padding: isMobile ? "32px 20px 64px" : "64px 56px 80px",
        display: "flex", flexDirection: isMobile ? "column" : "row",
        alignItems: "stretch", gap: isMobile ? 24 : 64,
      }}>
        {/* === LEFT: text === */}
        <div style={{
          flex: isMobile ? "0 0 auto" : "1 1 0%",
          display: "flex", flexDirection: "column", justifyContent: "space-between",
          order: isMobile ? 2 : 1,
          minHeight: isMobile ? "auto" : 660,
        }}>
          <div>
            <Eyebrow color={FERRIK.amber}>{slide.eyebrow}</Eyebrow>
            <h1 style={{
              fontFamily: FF.display,
              fontSize: isMobile ? 56 : 108,
              lineHeight: 0.94,
              letterSpacing: "-0.01em",
              margin: `${isMobile ? 20 : 32}px 0 0`,
              textTransform: "uppercase",
              whiteSpace: "pre-line",
              color: FERRIK.fg,
            }}>
              {slide.title}
            </h1>
            <p style={{
              marginTop: isMobile ? 20 : 28,
              fontFamily: FF.body,
              fontSize: isMobile ? 14 : 16,
              lineHeight: 1.55,
              color: FERRIK.fgMute,
              maxWidth: isMobile ? "100%" : 440,
            }}>
              {slide.desc}
            </p>
            <div style={{ marginTop: isMobile ? 28 : 40 }}>
              <WhatsAppCTA size={isMobile ? "md" : "lg"}>Order via WhatsApp</WhatsAppCTA>
            </div>
          </div>

          {/* Slide controls + dots */}
          <div style={{
            marginTop: isMobile ? 48 : 0,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: 16,
          }}>
            <div style={{ display: "flex", gap: 10 }}>
              <SlideArrowBtn dir="left" onClick={() => advance(-1)} />
              <SlideArrowBtn dir="right" onClick={() => advance(1)} />
            </div>
            <div style={{
              fontFamily: FF.mono, fontSize: 10,
              letterSpacing: "0.22em", color: FERRIK.steelMute,
              textTransform: "uppercase",
            }}>
              {String(idx + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  style={{
                    width: i === idx ? 28 : 10, height: 2,
                    background: i === idx ? FERRIK.amber : FERRIK.steelMute,
                    border: "none", cursor: "pointer", padding: 0,
                    transition: "width 220ms ease, background 220ms ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT: 3D object stage === */}
        <div style={{
          flex: isMobile ? "0 0 360px" : "1 1 0%",
          order: isMobile ? 1 : 2,
          position: "relative",
          background: `radial-gradient(ellipse at 60% 35%, ${FERRIK.surface2} 0%, ${FERRIK.surface} 45%, ${FERRIK.bg} 100%)`,
          border: `1px solid ${FERRIK.line}`,
          minHeight: isMobile ? 360 : 660,
        }}>
          {/* 3D canvas */}
          <div style={{ position: "absolute", inset: 0 }}>
            <SteelScene kind={slide.kind} />
          </div>

          {/* overlay corner ticks */}
          {(["tl", "tr", "bl", "br"] as const).map(p => (
            <div key={p} style={{
              position: "absolute", width: 12, height: 12,
              borderColor: FERRIK.steelMute, borderStyle: "solid", borderWidth: 0,
              ...(p === "tl" ? { top: 14, left: 14, borderTopWidth: 1, borderLeftWidth: 1 } : {}),
              ...(p === "tr" ? { top: 14, right: 14, borderTopWidth: 1, borderRightWidth: 1 } : {}),
              ...(p === "bl" ? { bottom: 14, left: 14, borderBottomWidth: 1, borderLeftWidth: 1 } : {}),
              ...(p === "br" ? { bottom: 14, right: 14, borderBottomWidth: 1, borderRightWidth: 1 } : {}),
            }} />
          ))}

          {/* spec lines */}
          <div style={{
            position: "absolute", top: 18, left: 24,
            fontFamily: FF.mono, fontSize: 10,
            letterSpacing: "0.22em", color: FERRIK.steelMute,
            textTransform: "uppercase",
          }}>{slide.spec}</div>
          <div style={{
            position: "absolute", top: 18, right: 24,
            fontFamily: FF.mono, fontSize: 10,
            letterSpacing: "0.22em", color: FERRIK.steelMute,
            textTransform: "uppercase",
          }}>3D · LIVE</div>
          <div style={{
            position: "absolute", bottom: 18, left: 24, right: 24,
            display: "flex", justifyContent: "space-between",
            fontFamily: FF.mono, fontSize: 10,
            letterSpacing: "0.22em", color: FERRIK.steelMute,
            textTransform: "uppercase",
          }}>
            <span>STEEL · 6MM</span>
            <span>ROTATING · 0.4 rad/s</span>
          </div>
        </div>
      </section>

      {/* === ABOUT STRIP === */}
      <section style={{
        padding: isMobile ? "64px 20px" : "120px 56px",
        borderTop: `1px solid ${FERRIK.line}`,
        background: FERRIK.surface,
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1.6fr",
          gap: isMobile ? 32 : 80,
        }}>
          <Eyebrow>About · the studio</Eyebrow>
          <div>
            <h2 style={{
              fontFamily: FF.display,
              fontSize: isMobile ? 36 : 56,
              lineHeight: 1.05,
              letterSpacing: "-0.005em",
              margin: 0,
              textTransform: "uppercase",
              color: FERRIK.fg,
            }}>
              A small atelier outside Tehran, working in a single material.
            </h2>
            <p style={{
              marginTop: isMobile ? 20 : 32,
              fontFamily: FF.body,
              fontSize: isMobile ? 14 : 16,
              lineHeight: 1.7,
              color: FERRIK.fgMute,
              maxWidth: 640,
            }}>
              Every piece is cut on a fiber laser to a tolerance of ±0.1&nbsp;mm,
              hand-deburred, and finished by the same two people who designed it.
              We don&apos;t do mass runs. We don&apos;t do online checkout. You message us,
              we cut your piece, we ship it.
            </p>
          </div>
        </div>
      </section>

      {/* === LINES OVERVIEW === */}
      <section style={{
        padding: isMobile ? "64px 20px" : "120px 56px",
        background: FERRIK.bg,
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          marginBottom: isMobile ? 32 : 56, gap: 24,
        }}>
          <div>
            <Eyebrow>02 / Lines</Eyebrow>
            <h2 style={{
              fontFamily: FF.display,
              fontSize: isMobile ? 36 : 56,
              margin: `${isMobile ? 14 : 20}px 0 0`,
              letterSpacing: "-0.005em", textTransform: "uppercase",
              lineHeight: 1, color: FERRIK.fg,
            }}>
              Four lines.
            </h2>
          </div>
          {!isMobile && (
            <OutlineButton>See all <Arrow size={10} /></OutlineButton>
          )}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
          gap: isMobile ? 12 : 18,
        }}>
          {SLIDES.map((s, i) => (
            <LineCard key={s.kind} slide={s} index={i} mobile={isMobile} />
          ))}
        </div>
      </section>

      <Footer vp={vp} />
    </div>
  );
}
