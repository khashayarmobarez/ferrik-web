<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project

A single-page marketing site built with the Next.js App Router for **Sidor** — a laser-cutting studio in Tehran making **steel fire pits**: garden centrepieces (Royal Flush, Hexagon) and a flat-pack **portable grill pit for camping**. Physical, made-to-order products shipped worldwide.

**Business context.** Ordering currently runs through **Telegram** (plus Instagram) — every CTA deep-links there via `telegramLink()` in `app/lib/site.ts`. Online checkout is planned later; keep product data (`app/lib/products.ts`) and contact config (`app/lib/site.ts`) centralized so checkout can be dropped in. Contact handles / prices / dimensions in those files are **placeholders** until the user supplies real ones. (History: the site was previously "Ferrik", steel football fan art — fully replaced in July 2026.)

# Tech stack

- **Next.js 16.2.7** — App Router (`app/`), React Server Components by default.
- **React 19.2.4**.
- **TypeScript 5** — strict mode. Path alias `@/*` → project root (`tsconfig.json`).
- **Tailwind CSS v4** — via `@tailwindcss/postcss`; loaded in `app/globals.css` with `@import "tailwindcss"` and configured inline through `@theme` (no `tailwind.config.js`).
- **Three.js 0.184** — WebGL 3D rendering for the hero object.
- **ESLint 9** (flat config, `eslint-config-next`).
- Fonts via `next/font/google`: Anton (display), Space Grotesk (body), JetBrains Mono (mono), Vazirmatn (Arabic/Persian).

# Commands

```bash
npm run dev     # start dev server (http://localhost:3000)
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

# Project structure

```
app/
  layout.tsx                       # Root layout: font setup, <html>/<body>, page metadata (title/description)
  page.tsx                         # Home route — renders <Homepage />
  globals.css                      # Tailwind v4 import + @theme tokens + base body styles + CSS variables
  favicon.ico
  lib/
    sidor-tokens.ts                # Design tokens: SIDOR color palette (incl. ember accent) + FF font-family map
    products.ts                    # Product catalog: PRODUCTS array (royalflush / hexagon / portable), typed
    site.ts                        # SITE contact config (Telegram/Instagram/email) + telegramLink() deep-link helper
  components/
    sidor/
      Homepage.tsx                 # "use client" — the whole page: nav, hero slideshow (live-fire video stage), about, range grid, portable feature, contact band, footer
      ui.tsx                       # Presentational primitives (SidorLogo, TelegramCTA, arrow/glyph, eyebrow, ProductPlate placeholders, ProductSilhouette)
      SteelScene.tsx               # UNUSED (kept in case 3D returns) — Three.js WebGL scene, crossfade on swap
      SteelObjectStatic.tsx        # Static SVG versions of the pits (for grids/lists)
      steel-builders.ts            # UNUSED (kept in case 3D returns) — Three.js fire-pit builders keyed by `kind`
public/
  firepit.mp4                      # Hero fire footage (muted autoplay loop); rest is default create-next-app SVGs
next.config.ts                     # Next config (currently empty)
postcss.config.mjs                 # Registers @tailwindcss/postcss
eslint.config.mjs                  # Flat ESLint config
tsconfig.json                      # strict; @/* path alias
```

`CLAUDE.md` is just `@AGENTS.md` — this file is the single source of truth for both. Edit here, not there.

# Architecture & conventions

- **Server vs client components.** Components are Server Components by default (App Router). Add `"use client"` only where needed — currently `Homepage.tsx` (hooks/state) and `SteelScene.tsx` (Three.js/DOM). `ui.tsx`, `SteelObjectStatic.tsx`, and `steel-builders.ts` are pure/presentational.
- **Inline styles, not Tailwind classes, inside the `sidor/` components.** The idiom was carried over from the original design prototype: inline `style={{ … }}` objects everywhere. Match the surrounding style when editing them; Tailwind is available but not the idiom here.
- **Design tokens are centralized** in `app/lib/sidor-tokens.ts`: `SIDOR` (colors — dark industrial palette, amber brand accent + hotter `ember` for fire glow) and `FF` (font-family strings that reference the `next/font` CSS variables). Pull colors/fonts from these, don't hardcode hex values in components.
- **Fonts** are declared in `layout.tsx` as CSS variables (`--font-anton`, `--font-space-grotesk`, `--font-jetbrains-mono`, `--font-vazirmatn`) and consumed via `FF` and `globals.css`.
- **Responsive layout** is driven by a `useViewport()` hook in `Homepage.tsx` returning `"mobile" | "desktop"` (breakpoint 768px), passed down as a `vp` prop — not by CSS media queries.
- **Product catalog is data-driven.** The hero slideshow and range grid map over `PRODUCTS` from `app/lib/products.ts`; each product's `kind` selects a placeholder silhouette (`ProductSilhouette` in `ui.tsx`) and a static SVG (`SteelObjectStatic.tsx`). To add/replace a product, keep these in sync.
- **Hero visual is video.** The hero's right stage plays `public/firepit.mp4` (muted, autoplaying, looping, `objectFit: cover`) under a vignette + mono spec overlays. The Three.js path (`SteelScene.tsx`, `steel-builders.ts`, the `three` dependency) is currently unused but kept in case 3D returns; if reviving it, builders must stamp `userData.maxOpacity` per mesh (see `finalize()`), and dispose paths must stay intact.
- **Commerce model.** No cart or online checkout yet — every CTA is a real `<a>` deep-linking to Telegram via `telegramLink(productName)` from `app/lib/site.ts`. Contact is Telegram/Instagram/email; copy emphasizes made-to-order, 7–14 day lead time, ships worldwide.
- **Bilingual.** EN/FA (Persian). Vazirmatn is loaded for Persian text; the EN·فا toggle in the nav is an affordance only (no localization yet).

# When editing

- Before writing Next.js code, consult `node_modules/next/dist/docs/` (App Router guides under `01-app/`) — this Next.js version may differ from prior knowledge.
- Keep hardcoded colors/fonts out of components — extend `sidor-tokens.ts` instead.
- If a change touches a product `kind`, keep the representations in sync: `PRODUCTS` entry (`app/lib/products.ts`), `ProductSilhouette` (placeholder art), and `SteelObjectStatic` (SVG).
