import Image from "next/image";
import type { ReactNode } from "react";

export type SponsorLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  href?: string;
};

type SponsorCardProps = {
  logo?: SponsorLogo;
  /** "light" = white card (Figma "Default"), "dark" = #3A3A3A card (Figma "Inverse"). */
  tone?: "light" | "dark";
  /** Card aspect ratio (width / height). */
  aspectRatio?: string;
  sizes?: string;
  className?: string;
  /**
   * When false the card is a plain, static tile: no hover/focus border, no
   * corner arrow and never a link (even if the logo has an `href`).
   */
  interactive?: boolean;
  /** Replaces the default logo image (e.g. for animated logo swaps). */
  children?: ReactNode;
};

/**
 * Figma "Sponsor card" (497:590): a rounded tile holding a sponsor logo.
 * Hover adds a thin grey border and a small arrow in the top-right corner.
 * Renders as a link when the logo has an `href`.
 * Pass `interactive={false}` for a static tile with none of the above.
 */
export default function SponsorCard({
  logo,
  tone = "light",
  aspectRatio = "190 / 91",
  sizes = "(min-width: 768px) 12rem, 40vw",
  className = "",
  interactive = true,
  children,
}: SponsorCardProps) {
  const logoContent = children ?? (logo ? (
    <span className="relative block w-[72%]" style={{ aspectRatio: `${logo.width} / ${logo.height}` }}>
      <Image alt={logo.name} className="object-contain" fill sizes={sizes} src={logo.src} />
    </span>
  ) : (
    <span className="px-4 text-center font-dinText text-sm text-[#595959]">Sponsor details coming soon.</span>
  ));

  if (!interactive) {
    const staticTone = tone === "dark" ? "bg-[#3A3A3A]" : "bg-white";
    return (
      <div
        className={`relative flex items-center justify-center rounded-xl border border-transparent ${staticTone} ${className}`.trim()}
        style={{ aspectRatio }}
      >
        {logoContent}
      </div>
    );
  }

  const toneClass =
    tone === "dark"
      ? "bg-[#3A3A3A] hover:border-[#D9D9D9] focus-visible:border-[#D9D9D9] text-[#D9D9D9]"
      : "bg-white hover:border-[#8A8A8A] focus-visible:border-[#8A8A8A] text-[#8A8A8A]";
  const classes = `group relative flex items-center justify-center rounded-xl border border-transparent transition-[border-color] duration-200 ease-[cubic-bezier(0,0,0.2,1)] focus-visible:outline-none ${toneClass} ${className}`.trim();

  const content = (
    <>
      {logoContent}
      <svg
        aria-hidden="true"
        className="absolute right-[6%] top-[14%] h-[0.6875rem] w-[0.6875rem] -translate-x-0.5 translate-y-0.5 opacity-0 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0,0,0.2,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        fill="none"
        viewBox="0 0 10.8536 10.8536"
      >
        <path
          d="M0.353553 10.5L10.3536 0.5M10.3536 10.5V0.5H0.353553"
          stroke="currentColor"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );

  if (logo?.href) {
    return (
      <a className={classes} href={logo.href} rel="noreferrer" style={{ aspectRatio }} target="_blank">
        {content}
      </a>
    );
  }

  return (
    <div className={classes} style={{ aspectRatio }}>
      {content}
    </div>
  );
}
