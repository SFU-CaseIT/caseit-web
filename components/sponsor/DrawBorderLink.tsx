import type { ReactNode } from "react";

type DrawBorderLinkProps = {
  href: string;
  children: ReactNode;
  icon: ReactNode;
  /** Unique id for this link's gradient, so two links can share a page. */
  gradientId: string;
  /** "light" = white text and border (on dark), "dark" = #111 text and border (on white). */
  tone?: "light" | "dark";
  drawColor?: string;
  className?: string;
};

/**
 * The Figma "CTA link": an icon and label in a thin bordered box. On hover a
 * red-to-rose border draws clockwise from the top-left, the same effect as the
 * homepage's "Request sponsorship package" button (it reuses the global
 * `.sponsor-package` styles in globals.css).
 */
export default function DrawBorderLink({
  href,
  children,
  icon,
  gradientId,
  tone = "light",
  drawColor,
  className = "",
}: DrawBorderLinkProps) {
  const toneClass =
    tone === "dark" ? "text-[#111111] before:!border-[#111111]" : "text-white";

  return (
    <a
      className={`sponsor-package inline-flex items-center gap-[0.9375rem] text-left sm:whitespace-nowrap border border-transparent px-5 py-4 font-dinText text-xl leading-none focus-visible:outline-none ${toneClass} ${className}`.trim()}
      href={href}
    >
      <svg aria-hidden="true" className="sponsor-package-draw">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" style={{ stopColor: drawColor ?? "var(--caseit-red)" }} />
            <stop offset="1" style={{ stopColor: drawColor ?? "var(--caseit-rose)" }} />
          </linearGradient>
        </defs>
        {/* A rect's path starts at its top-left corner and runs clockwise. */}
        <rect
          height="100%"
          pathLength="1"
          style={{ stroke: `url(#${gradientId})` }}
          width="100%"
          x="0"
          y="0"
        />
      </svg>
      {icon}
      {children}
    </a>
  );
}

/** Network glyph used on the "Request sponsorship package" button (same as the homepage). */
export function PackageIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-[2.5625rem] w-[3.375rem] shrink-0"
      fill="none"
      viewBox="20 14 62 48"
    >
      <path
        d="M74.5 17C76.433 17 78 18.567 78 20.5C78 22.433 76.433 24 74.5 24C73.3837 24 72.3899 23.477 71.749 22.6631L51.7715 37.4287L57.6162 43.5166C58.2474 42.6006 59.3035 42 60.5 42C62.433 42 64 43.567 64 45.5C64 47.433 62.433 49 60.5 49C59.1994 49 58.0653 48.2902 57.4619 47.2373L30.998 54.4541C30.9982 54.4694 31 54.4847 31 54.5C31 56.433 29.433 58 27.5 58C25.567 58 24 56.433 24 54.5C24 52.567 25.567 51 27.5 51C28.5455 51 29.4837 51.4587 30.125 52.1855L50.2627 37.3008L37.1143 23.6045C36.6311 23.8562 36.0825 24 35.5 24C33.567 24 32 22.433 32 20.5C32 18.567 33.567 17 35.5 17C37.433 17 39 18.567 39 20.5C39 21.4871 38.59 22.3774 37.9326 23.0137L51.0732 36.7012L71.2471 21.791C71.0883 21.3914 71 20.9561 71 20.5C71 18.567 72.567 17 74.5 17ZM30.6729 53.0234C30.7385 53.1643 30.7961 53.3097 30.8428 53.46L57.0928 46.3008C57.0326 46.0436 57 45.7756 57 45.5C57 45.144 57.0526 44.8002 57.1514 44.4766L50.9609 38.0283L30.6729 53.0234Z"
        fill="currentColor"
      />
    </svg>
  );
}
