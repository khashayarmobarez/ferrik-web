// Sidor — shared design tokens for the production site.
// Premium minimal industrial brand: dark + brushed steel + a warm fire accent.
// A steel fire-pit studio; the amber/ember accent doubles as the flame color.
// Font families reference the next/font CSS variables declared in app/layout.tsx.

export const SIDOR = {
  bg:        '#0A0A0A',  // near-black
  surface:   '#141414',  // card / section background
  surface2:  '#1C1C1C',  // raised
  line:      '#262626',  // hairlines
  steel:     '#C4C4C4',  // brushed metal accent
  steelDim:  '#8C8C8C',  // metadata text
  steelMute: '#5A5A5A',  // borders, divider mid-tone
  amber:     '#C8772D',  // primary brand accent — deep amber (reads as ember)
  amberDim:  '#8A5523',
  ember:     '#E8551F',  // hotter flame tone — 3D pit glow / heat highlights
  emberDim:  '#A63912',
  fg:        '#EFEDE8',  // body off-white (slightly warm)
  fgMute:    '#A6A29B',
} as const;

// Type families. Display: Anton (industrial). Body: Space Grotesk.
// Mono: JetBrains Mono. Each resolves through a next/font CSS variable.
export const FF = {
  display: 'var(--font-anton), "Archivo Black", sans-serif',
  body:    'var(--font-space-grotesk), "Inter", sans-serif',
  mono:    'var(--font-jetbrains-mono), "IBM Plex Mono", monospace',
} as const;
