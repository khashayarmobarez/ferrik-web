<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project

A single-page marketing site built with the Next.js App Router. Repo/business name is **Sidor** (package name is currently `ferrik-web`).

**Business context — read this before changing content.** The site currently presents **"Ferrik"**, a laser-cutting studio in Iran selling steel football fan art (crests, scarves, badges) to European supporters, ordered over WhatsApp. **The business is pivoting to fire pits and portable fire pits for camping.** The code, brand name (`Ferrik`), design tokens, 3D models, and copy still reflect the old steel-fan-art concept — expect to replace product data, models, and copy as the pivot proceeds. When something says "steel crest / scarf / badge", treat it as legacy content slated for replacement, not a fixed requirement.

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
    ferrik-tokens.ts               # Design tokens: FERRIK color palette + FF font-family map
  components/
    ferrik/
      Homepage.tsx                 # "use client" — the whole page: top nav, hero slideshow, about, lines grid, footer
      ui.tsx                       # Presentational primitives (logo, buttons, arrow/glyph, eyebrow, product placeholders)
      SteelScene.tsx               # "use client" — Three.js WebGL scene (auto-rotating hero object, crossfade on swap)
      SteelObjectStatic.tsx        # Static SVG versions of the objects (used in the grid where WebGL is overkill)
      steel-builders.ts            # Three.js geometry builders + BUILDERS registry keyed by `kind`
public/                            # Static SVGs (default create-next-app assets)
next.config.ts                     # Next config (currently empty)
postcss.config.mjs                 # Registers @tailwindcss/postcss
eslint.config.mjs                  # Flat ESLint config
tsconfig.json                      # strict; @/* path alias
```

`CLAUDE.md` is just `@AGENTS.md` — this file is the single source of truth for both. Edit here, not there.

# Architecture & conventions

- **Server vs client components.** Components are Server Components by default (App Router). Add `"use client"` only where needed — currently `Homepage.tsx` (hooks/state) and `SteelScene.tsx` (Three.js/DOM). `ui.tsx`, `SteelObjectStatic.tsx`, and `steel-builders.ts` are pure/presentational.
- **Inline styles, not Tailwind classes, inside the `ferrik/` components.** These were ported from a design prototype (`ferrik-*.jsx`) and use inline `style={{ … }}` objects to preserve the prototype look verbatim. Match the surrounding style when editing them; Tailwind is available but not the idiom here.
- **Design tokens are centralized** in `app/lib/ferrik-tokens.ts`: `FERRIK` (colors — dark industrial palette with a single amber accent) and `FF` (font-family strings that reference the `next/font` CSS variables). Pull colors/fonts from these, don't hardcode hex values in components.
- **Fonts** are declared in `layout.tsx` as CSS variables (`--font-anton`, `--font-space-grotesk`, `--font-jetbrains-mono`, `--font-vazirmatn`) and consumed via `FF` and `globals.css`.
- **Responsive layout** is driven by a `useViewport()` hook in `Homepage.tsx` returning `"mobile" | "desktop"` (breakpoint 768px), passed down as a `vp` prop — not by CSS media queries.
- **Product catalog is data-driven.** The hero slideshow and "lines" grid map over a `SLIDES` array in `Homepage.tsx`; each item has a `kind` string that selects a 3D builder (`steel-builders.ts` `BUILDERS[kind]`) and a static SVG (`SteelObjectStatic.tsx`). To add/replace a product you generally: add its entry to `SLIDES`, add a `kind` builder to `BUILDERS`, and add the matching static SVG.
- **3D lifecycle.** `SteelScene.tsx` sets up the scene/renderer once on mount, swaps objects on `kind` change with a crossfade, and disposes geometry/materials via `disposeObject`. Keep the dispose paths intact to avoid WebGL leaks.
- **Commerce model.** No cart or online checkout — the CTA is "Order via WhatsApp". Contact is WhatsApp/email/Instagram; copy emphasizes made-to-order.
- **Bilingual.** EN/FA (Persian). Vazirmatn is loaded for Persian text.

# When editing

- Before writing Next.js code, consult `node_modules/next/dist/docs/` (App Router guides under `01-app/`) — this Next.js version may differ from prior knowledge.
- Keep hardcoded colors/fonts out of components — extend `ferrik-tokens.ts` instead.
- If a change touches a product `kind`, keep the three representations in sync: `SLIDES` entry, `BUILDERS` (3D), and `SteelObjectStatic` (SVG).
