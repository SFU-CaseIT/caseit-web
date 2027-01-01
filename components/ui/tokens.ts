/**
 * Design tokens copied from the Figma file (page "revising - evelyn").
 *
 * These mirror Figma variables that are not yet in tailwind.config.ts. Components in
 * components/ui use them as Tailwind arbitrary values (e.g. `bg-[#f3f0f0]`) so nothing
 * in the shared config had to change. See DESIGN-AUDIT.md for the proposal to promote
 * them to named Tailwind colors.
 */
export const colors = {
  black100: "#111111", // --black-100
  black: "#000000", // --color-17
  panel: "#141414", // --color-15 (spotlight cards, contact panels)
  cardInverse: "#3a3a3a", // --color-14 (inverse sponsor card)
  grey400: "#5f5f5f", // --grey-400 (join testimonial card)
  grey300: "#8a8a8a", // --grey-300
  grey100: "#d9d9d9", // --grey-100
  pink100: "#f3f0f0", // --pink-100 (light panels)
  pink200: "#e0d8d8", // --pink-200 (FAQ border)
  red100: "#be3b35", // --red-100 (CaseIT red)
  rose: "#d8c7c7", // gradient end
  white200: "#fefefe", // --white-200
  categoryBlue: "#346bda",
  tierPlatinum: "#deeefe",
  tierGold: "#e7dfc4",
  tierSilver: "#d9d9d9",
  tierBronze: "#e7d4c4",
} as const;

/** Ease-out used for every transition on the site: cubic-bezier(0, 0, 0.2, 1). */
export const EASE_OUT_CSS = "cubic-bezier(0,0,0.2,1)";
export const EASE_OUT = [0, 0, 0.2, 1] as const;

/** Brand gradient used by hover underlines and CTA borders (black → red → rose). */
export const BRAND_GRADIENT_STOPS = [colors.black100, colors.red100, colors.rose] as const;
