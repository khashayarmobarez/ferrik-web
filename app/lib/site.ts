// Sidor — site-wide config: brand + outbound contact channels.
// Single source of truth for the links every CTA points at. Ordering is
// Telegram-first for now; online-checkout config will be added here later.

export const SITE = {
  brand: "Sidor",
  tagline: "Steel fire pits, cut to order",
  location: "Tehran, IR",

  // ⚠️ PLACEHOLDERS — replace with the real accounts before launch.
  telegram: "https://t.me/sidorfire",
  instagram: "https://instagram.com/sidorfire",
  email: "hello@sidor.studio",
} as const;

// Prefilled message for the Telegram deep-link (optional, harmless if ignored).
export function telegramLink(product?: string): string {
  return product
    ? `${SITE.telegram}?text=${encodeURIComponent(`Hi Sidor — I'd like to order the ${product}.`)}`
    : SITE.telegram;
}
