"use client";

// Sidor — homepage. Steel fire pits, cut to order; Royal Flush leads the hero.
// Inline-styled to match the ported prototype idiom (see AGENTS.md). Layout is
// driven by a `useViewport()` hook that picks mobile/desktop from the real
// viewport width. All order paths deep-link to Telegram (app/lib/site.ts).

import { useEffect, useState } from "react";
import { SIDOR, FF } from "../../lib/sidor-tokens";
import { PRODUCTS, type Product } from "../../lib/products";
import { SITE, telegramLink } from "../../lib/site";
import {
  SidorLogo, Arrow, Eyebrow, TelegramCTA, ProductPlate,
} from "./ui";

type VP = "mobile" | "desktop";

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

const NAV_LINKS = [
  { label: "Fire pits", href: "#range" },
  { label: "Portable", href: "#portable" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

function TopNav({ vp = "desktop" }: { vp?: VP }) {
  const isMobile = vp === "mobile";
  return (
    <header style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: isMobile ? "18px 20px" : "28px 56px",
      borderBottom: `1px solid ${SIDOR.line}`,
      position: "relative", zIndex: 5,
      background: SIDOR.bg,
    }}>
      <SidorLogo size={isMobile ? 13 : 16} />
      {!isMobile && (
        <nav style={{
          display: "flex", gap: 32,
          fontFamily: FF.mono, fontSize: 11, letterSpacing: "0.22em",
          color: SIDOR.fgMute, textTransform: "uppercase",
        }}>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} style={{ color: SIDOR.fgMute, textDecoration: "none" }}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
      <div style={{
        display: "flex", gap: 14, alignItems: "center",
        fontFamily: FF.mono, fontSize: isMobile ? 9 : 10,
        letterSpacing: "0.22em", color: SIDOR.fgMute, textTransform: "uppercase",
      }}>
        <span style={{ fontFamily: "var(--font-vazirmatn), sans-serif" }}>EN · فا</span>
        {isMobile ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ width: 18, height: 1, background: SIDOR.fg }} />
            <span style={{ width: 18, height: 1, background: SIDOR.fg }} />
          </div>
        ) : (
          <a
            href={SITE.telegram}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: SIDOR.amber, borderLeft: `1px solid ${SIDOR.line}`, paddingLeft: 16, textDecoration: "none" }}
          >
            Telegram
          </a>
        )}
      </div>
    </header>
  );
}

interface FooterItem { label: string; href: string; external?: boolean }

function FooterCol({ title, items, small = false }: { title: string; items: FooterItem[]; small?: boolean }) {
  return (
    <div>
      <div style={{
        fontFamily: FF.mono, fontSize: small ? 9 : 10,
        letterSpacing: "0.24em", color: SIDOR.amber, textTransform: "uppercase",
        marginBottom: 14,
      }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: small ? 8 : 10 }}>
        {items.map(it => (
          <a
            key={it.label}
            href={it.href}
            {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            style={{
              fontFamily: FF.body, fontSize: small ? 12 : 13,
              color: SIDOR.fg, textDecoration: "none",
            }}
          >{it.label}</a>
        ))}
      </div>
    </div>
  );
}

const REACH_ITEMS: FooterItem[] = [
  { label: "Telegram", href: SITE.telegram, external: true },
  { label: "Instagram", href: SITE.instagram, external: true },
  { label: "Email", href: `mailto:${SITE.email}` },
];

function Footer({ vp = "desktop" }: { vp?: VP }) {
  const isMobile = vp === "mobile";
  const rangeItems: FooterItem[] = PRODUCTS.map(p => ({ label: p.name, href: "#range" }));
  return (
    <footer style={{
      borderTop: `1px solid ${SIDOR.line}`,
      padding: isMobile ? "40px 20px 32px" : "64px 56px 40px",
      background: SIDOR.bg,
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr 1fr 1fr",
        gap: isMobile ? 32 : 48,
        paddingBottom: isMobile ? 32 : 56,
        borderBottom: `1px solid ${SIDOR.line}`,
      }}>
        <div>
          <SidorLogo size={isMobile ? 14 : 18} />
          <p style={{
            marginTop: 18, fontFamily: FF.body,
            fontSize: isMobile ? 12 : 13, lineHeight: 1.65,
            color: SIDOR.fgMute, maxWidth: 340,
          }}>
            A laser-cutting studio making steel fire pits — from garden
            centrepieces to flat-pack pits that ride in the boot. Message us,
            we cut your pit, we ship it.
          </p>
        </div>
        {!isMobile && (
          <>
            <FooterCol title="Range" items={rangeItems} />
            <FooterCol title="Studio" items={[
              { label: "About", href: "#studio" },
              { label: "Portable line", href: "#portable" },
              { label: "Contact", href: "#contact" },
            ]} />
            <FooterCol title="Reach" items={REACH_ITEMS} />
          </>
        )}
        {isMobile && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <FooterCol title="Range" items={rangeItems} small />
            <FooterCol title="Reach" items={REACH_ITEMS} small />
          </div>
        )}
      </div>
      <div style={{
        marginTop: 24,
        display: "flex", justifyContent: "space-between",
        fontFamily: FF.mono, fontSize: isMobile ? 9 : 10,
        letterSpacing: "0.22em", textTransform: "uppercase", color: SIDOR.steelMute,
        flexWrap: "wrap", gap: 12,
      }}>
        <span>© {SITE.brand} 2026 · {SITE.location}</span>
        <span>Made to order · Ships worldwide</span>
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
        border: `1px solid ${SIDOR.steelMute}`,
        cursor: "pointer", borderRadius: 0,
        color: SIDOR.fg,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        padding: 0,
      }}
    >
      <Arrow dir={dir} size={14} />
    </button>
  );
}

function ProductCard({ product, index, mobile }: { product: Product; index: number; mobile: boolean }) {
  return (
    <a
      href={telegramLink(product.name)}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        background: SIDOR.surface,
        border: `1px solid ${SIDOR.line}`,
        padding: mobile ? "16px 16px 18px" : "24px 24px 28px",
        cursor: "pointer",
        position: "relative",
        display: "block",
        textDecoration: "none",
      }}
    >
      <div style={{
        fontFamily: FF.mono, fontSize: 9,
        color: SIDOR.steelMute, letterSpacing: "0.22em",
        textTransform: "uppercase",
        display: "flex", justifyContent: "space-between",
      }}>
        <span>0{index + 1}</span>
        <span>{product.category === "portable" ? "Camp & trail" : "Garden"}</span>
      </div>
      <div style={{ margin: mobile ? "20px 0 18px" : "28px 0 24px" }}>
        <ProductPlate
          kind={product.kind}
          caption={product.name.toUpperCase()}
          ratio={mobile ? 1.3 : 0.95}
        />
      </div>
      <div style={{
        fontFamily: FF.display,
        fontSize: mobile ? 20 : 26,
        textTransform: "uppercase", letterSpacing: "0.01em",
        color: SIDOR.fg,
      }}>{product.name}</div>
      <div style={{
        marginTop: 10,
        fontFamily: FF.mono, fontSize: mobile ? 9 : 10,
        color: SIDOR.steelDim, letterSpacing: "0.14em", textTransform: "uppercase",
      }}>
        {product.dimensions}
      </div>
      <div style={{
        marginTop: mobile ? 12 : 16, paddingTop: mobile ? 10 : 14,
        borderTop: `1px solid ${SIDOR.line}`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontFamily: FF.mono, fontSize: mobile ? 9 : 10,
        color: SIDOR.steelDim, letterSpacing: "0.18em", textTransform: "uppercase",
      }}>
        <span>From {product.priceFrom}</span>
        <Arrow size={mobile ? 9 : 10} color={SIDOR.steel} />
      </div>
    </a>
  );
}

// Spec-sheet row — mono label/value pair with a hairline top border.
function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "baseline",
      padding: "12px 0",
      borderTop: `1px solid ${SIDOR.line}`,
      fontFamily: FF.mono, fontSize: 10,
      letterSpacing: "0.18em", textTransform: "uppercase",
    }}>
      <span style={{ color: SIDOR.steelMute }}>{label}</span>
      <span style={{ color: SIDOR.fg }}>{value}</span>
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
  const product = PRODUCTS[idx];

  const advance = (delta: number) => setIdx(i => (i + delta + PRODUCTS.length) % PRODUCTS.length);

  return (
    <div style={{
      width: "100%",
      background: SIDOR.bg, color: SIDOR.fg,
      fontFamily: FF.body, overflow: "hidden",
    }}>
      <TopNav vp={vp} />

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
            <Eyebrow color={SIDOR.amber}>{product.eyebrow}</Eyebrow>
            <h1 style={{
              fontFamily: FF.display,
              fontSize: isMobile ? 56 : 108,
              lineHeight: 0.94,
              letterSpacing: "-0.01em",
              margin: `${isMobile ? 20 : 32}px 0 0`,
              textTransform: "uppercase",
              whiteSpace: "pre-line",
              color: SIDOR.fg,
            }}>
              {product.title}
            </h1>
            <p style={{
              marginTop: isMobile ? 20 : 28,
              fontFamily: FF.body,
              fontSize: isMobile ? 14 : 16,
              lineHeight: 1.55,
              color: SIDOR.fgMute,
              maxWidth: isMobile ? "100%" : 440,
            }}>
              {product.desc}
            </p>
            <div style={{ marginTop: isMobile ? 28 : 40 }}>
              <TelegramCTA size={isMobile ? "md" : "lg"} href={telegramLink(product.name)}>
                Order on Telegram
              </TelegramCTA>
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
              letterSpacing: "0.22em", color: SIDOR.steelMute,
              textTransform: "uppercase",
            }}>
              {String(idx + 1).padStart(2, "0")} / {String(PRODUCTS.length).padStart(2, "0")}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {PRODUCTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  style={{
                    width: i === idx ? 28 : 10, height: 2,
                    background: i === idx ? SIDOR.amber : SIDOR.steelMute,
                    border: "none", cursor: "pointer", padding: 0,
                    transition: "width 220ms ease, background 220ms ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* === RIGHT: live fire stage === */}
        <div style={{
          flex: isMobile ? "0 0 360px" : "1 1 0%",
          order: isMobile ? 1 : 2,
          position: "relative",
          background: SIDOR.bg,
          border: `1px solid ${SIDOR.line}`,
          minHeight: isMobile ? 360 : 660,
          overflow: "hidden",
        }}>
          {/* fire footage. The ref re-asserts muted + play() because React
              doesn't serialize `muted` into SSR HTML, which can stall
              muted-autoplay on first load. */}
          <video
            src="/firepit.mp4"
            autoPlay
            muted
            loop
            playsInline
            ref={(el) => {
              if (el) {
                el.muted = true;
                el.play().catch(() => { /* autoplay blocked — poster frame stays */ });
              }
            }}
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "cover",
            }}
          />

          {/* edge vignette so the mono labels stay legible over the flames */}
          <div style={{
            position: "absolute", inset: 0,
            background: `linear-gradient(180deg, ${SIDOR.bg}B3 0%, transparent 22%, transparent 72%, ${SIDOR.bg}CC 100%)`,
            pointerEvents: "none",
          }} />

          {/* overlay corner ticks */}
          {(["tl", "tr", "bl", "br"] as const).map(p => (
            <div key={p} style={{
              position: "absolute", width: 12, height: 12,
              borderColor: SIDOR.steelMute, borderStyle: "solid", borderWidth: 0,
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
            letterSpacing: "0.22em", color: SIDOR.steelMute,
            textTransform: "uppercase",
          }}>{product.spec}</div>
          <div style={{
            position: "absolute", top: 18, right: 24,
            fontFamily: FF.mono, fontSize: 10,
            letterSpacing: "0.22em", color: SIDOR.steelMute,
            textTransform: "uppercase",
          }}>LIVE FIRE</div>
          <div style={{
            position: "absolute", bottom: 18, left: 24, right: 24,
            display: "flex", justifyContent: "space-between",
            fontFamily: FF.mono, fontSize: 10,
            letterSpacing: "0.22em", color: SIDOR.steelMute,
            textTransform: "uppercase",
          }}>
            <span>{product.material}</span>
            <span>FILMED AT THE STUDIO</span>
          </div>
        </div>
      </section>

      {/* === ABOUT STRIP === */}
      <section id="studio" style={{
        padding: isMobile ? "64px 20px" : "120px 56px",
        borderTop: `1px solid ${SIDOR.line}`,
        background: SIDOR.surface,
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
              color: SIDOR.fg,
            }}>
              A small workshop outside Tehran, working in steel and fire.
            </h2>
            <p style={{
              marginTop: isMobile ? 20 : 32,
              fontFamily: FF.body,
              fontSize: isMobile ? 14 : 16,
              lineHeight: 1.7,
              color: SIDOR.fgMute,
              maxWidth: 640,
            }}>
              Every pit is cut on a fiber laser to a tolerance of ±0.1&nbsp;mm,
              welded, hand-deburred, and heat-finished by the same two people
              who designed it. We don&apos;t do mass runs. We don&apos;t do
              warehouses. You message us, we cut your pit, we ship it.
            </p>
          </div>
        </div>
      </section>

      {/* === THE RANGE === */}
      <section id="range" style={{
        padding: isMobile ? "64px 20px" : "120px 56px",
        background: SIDOR.bg,
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          marginBottom: isMobile ? 32 : 56, gap: 24,
        }}>
          <div>
            <Eyebrow>02 / The range</Eyebrow>
            <h2 style={{
              fontFamily: FF.display,
              fontSize: isMobile ? 36 : 56,
              margin: `${isMobile ? 14 : 20}px 0 0`,
              letterSpacing: "-0.005em", textTransform: "uppercase",
              lineHeight: 1, color: SIDOR.fg,
            }}>
              Three pits.
            </h2>
          </div>
          {!isMobile && (
            <div style={{
              fontFamily: FF.mono, fontSize: 10,
              letterSpacing: "0.22em", color: SIDOR.steelMute, textTransform: "uppercase",
              paddingBottom: 6,
            }}>
              Made to order · 7–14 days
            </div>
          )}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: isMobile ? 16 : 18,
        }}>
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.kind} product={p} index={i} mobile={isMobile} />
          ))}
        </div>
      </section>

      {/* === PORTABLE FEATURE === */}
      <section id="portable" style={{
        padding: isMobile ? "64px 20px" : "120px 56px",
        borderTop: `1px solid ${SIDOR.line}`,
        background: SIDOR.surface,
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1.1fr 1fr",
          gap: isMobile ? 40 : 80,
          alignItems: "center",
        }}>
          <div>
            <Eyebrow color={SIDOR.amber}>03 / Portable</Eyebrow>
            <h2 style={{
              fontFamily: FF.display,
              fontSize: isMobile ? 36 : 56,
              lineHeight: 1.05,
              margin: `${isMobile ? 14 : 20}px 0 0`,
              letterSpacing: "-0.005em", textTransform: "uppercase",
              color: SIDOR.fg,
            }}>
              The campsite, upgraded.
            </h2>
            <p style={{
              marginTop: isMobile ? 18 : 26,
              fontFamily: FF.body,
              fontSize: isMobile ? 14 : 16,
              lineHeight: 1.7,
              color: SIDOR.fgMute,
              maxWidth: 520,
            }}>
              The Portable Grill Pit slots together from five interlocking
              plates — no bolts, no tools, no loose parts. Flat in the boot on
              the drive out, a contained fire and a proper grill once you&apos;re
              there, cool and flat again before you leave.
            </p>
            <div style={{ marginTop: isMobile ? 24 : 36, maxWidth: 460 }}>
              <SpecRow label="Assembly" value="Slot-together · no tools" />
              <SpecRow label="Folds to" value="45 × 35 × 3 cm" />
              <SpecRow label="Cooks" value="Grill grate + 8 skewer slots" />
              <SpecRow label="Steel" value="3 mm stainless" />
            </div>
            <div style={{ marginTop: isMobile ? 28 : 36 }}>
              <TelegramCTA size="md" filled={false} href={telegramLink("Portable Grill Pit")}>
                Ask about the Portable
              </TelegramCTA>
            </div>
          </div>
          <ProductPlate kind="portable" caption="FLAT-PACK · ASSEMBLED" ratio={isMobile ? 1.3 : 1.05} />
        </div>
      </section>

      {/* === CONTACT BAND === */}
      <section id="contact" style={{
        padding: isMobile ? "72px 20px" : "120px 56px",
        borderTop: `1px solid ${SIDOR.line}`,
        background: SIDOR.bg,
        textAlign: "center",
      }}>
        <Eyebrow color={SIDOR.amber}>04 / Contact</Eyebrow>
        <h2 style={{
          fontFamily: FF.display,
          fontSize: isMobile ? 44 : 72,
          margin: `${isMobile ? 18 : 28}px 0 0`,
          letterSpacing: "-0.005em", textTransform: "uppercase",
          lineHeight: 1, color: SIDOR.fg,
        }}>
          Light one up.
        </h2>
        <p style={{
          margin: `${isMobile ? 16 : 22}px auto 0`,
          fontFamily: FF.body,
          fontSize: isMobile ? 14 : 16,
          lineHeight: 1.6,
          color: SIDOR.fgMute,
          maxWidth: 480,
        }}>
          Message us on Telegram — tell us which pit, we confirm specs and
          shipping, then we cut. Every piece leaves the studio in 7–14 days.
        </p>
        <div style={{
          marginTop: isMobile ? 28 : 40,
          display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap",
        }}>
          <TelegramCTA size={isMobile ? "md" : "lg"} />
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "transparent",
              color: SIDOR.steel,
              border: `1px solid ${SIDOR.steelMute}`,
              padding: isMobile ? "16px 22px" : "20px 28px",
              fontFamily: FF.mono,
              fontSize: isMobile ? 12 : 13,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "inline-flex", alignItems: "center", gap: 10,
            }}
          >
            Instagram <Arrow size={10} />
          </a>
        </div>
      </section>

      <Footer vp={vp} />
    </div>
  );
}
