/**
 * Shared vertical rhythm for the public pages.
 *
 * Figma's per-page gaps are mostly one-off, so only the values that repeat
 * near-identically across pages are tokenised here.
 */
export const sectionGap = {
  /** Default gap between stacked page sections. */
  default: "mt-28 md:mt-[12rem]",
  /** Larger gap before a feature section. */
  large: "mt-28 md:mt-[15rem]",
} as const;
