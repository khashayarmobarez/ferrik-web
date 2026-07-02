// Sidor — product catalog. Data-driven so the hero slideshow, the range grid,
// and (later) product pages / checkout all read from one place.
//
// Each `kind` maps to a 3D builder in components/sidor/steel-builders.ts
// (BUILDERS[kind]) and a static silhouette in ui.tsx (ProductSilhouette).
// Keep the three representations in sync when adding a product.
//
// NOTE: prices, dimensions and materials are placeholders — replace with the
// real specs before launch.

export type ProductKind = "royalflush" | "hexagon" | "portable";

export interface Product {
  kind: ProductKind;
  name: string;        // short label — grid cards, nav
  eyebrow: string;     // section index, e.g. "01 / Fire pits"
  title: string;       // hero headline (may contain \n for a line break)
  desc: string;
  spec: string;        // shown on the 3D stage, e.g. "TYPE · GARDEN PIT"
  priceFrom: string;   // "€240"
  dimensions: string;
  material: string;
  category: "backyard" | "portable";
}

// Hero slide order — Royal Flush leads (the marketing piece).
export const PRODUCTS: Product[] = [
  {
    kind: "royalflush",
    name: "Royal Flush",
    eyebrow: "01 / Fire pits",
    title: "Fire, dealt\nin steel.",
    desc: "A royal-flush hand cut clean through the walls of a heavy steel pit. Light it and the cards glow from the coals inside — a centrepiece for the garden that earns its keep every night it burns.",
    spec: "TYPE · GARDEN PIT",
    priceFrom: "€240",
    dimensions: "60 × 60 × 40 cm",
    material: "4 mm cold-rolled steel",
    category: "backyard",
  },
  {
    kind: "hexagon",
    name: "Hexagon",
    eyebrow: "02 / Fire pits",
    title: "Six sides.\nOne fire.",
    desc: "A six-panel hexagonal pit with geometric vents cut around the base. Clean lines, even draw, and a wide bed for logs — the quiet one in the range.",
    spec: "TYPE · GARDEN PIT",
    priceFrom: "€210",
    dimensions: "55 cm across · 38 cm tall",
    material: "4 mm cold-rolled steel",
    category: "backyard",
  },
  {
    kind: "portable",
    name: "Portable Grill Pit",
    eyebrow: "03 / Portable",
    title: "Packs flat.\nBurns anywhere.",
    desc: "A flat-pack fire pit and BBQ grill in one. Interlocking panels slot together in seconds without tools, then break down flat to slide into the boot. Fire pit by night, grill by day.",
    spec: "TYPE · CAMP PIT + GRILL",
    priceFrom: "€120",
    dimensions: "Folds to 45 × 35 × 3 cm",
    material: "3 mm stainless steel",
    category: "portable",
  },
];
