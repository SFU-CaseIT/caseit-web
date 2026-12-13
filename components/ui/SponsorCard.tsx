import clsx from "clsx";
import Image from "next/image";
import type { ReactNode } from "react";

/*
 * Figma: components / "Sponsor card" (497:590)
 *   Color=Default (white) | Inverse (#3a3a3a)  ×  State=Default | Hover
 * 230×106 at Figma size: padding 32, radius 12, logo 166×42 centred.
 * Hover adds a 1px border (Default #8a8a8a, Inverse #d9d9d9) and an 11px ↗ arrow in the
 * top-right corner (inset 14.15% top / 6.09% right). The border is reserved as transparent
 * in the default state so nothing shifts on hover.
 */

export type SponsorCardProps = {
  /** Sponsor logo. Pass `logo` for a custom node instead. */
  logoSrc?: string;
  logoAlt: string;
  logo?: ReactNode;
  /** Sponsor website. Without it the card renders as a static <div>. */
  href?: string;
  color?: "default" | "inverse";
  className?: string;
};

export default function SponsorCard({ logoSrc, logoAlt, logo, href, color = "default", className }: SponsorCardProps) {
  const inverse = color === "inverse";
  const classes = clsx(
    "group relative flex aspect-[230/106] w-full items-center justify-center rounded-[12px] border border-transparent p-8 transition-[border-color] duration-200 ease-[cubic-bezier(0,0,0.2,1)] focus-visible:outline-none",
    inverse ? "bg-[#3a3a3a] hover:border-[#d9d9d9] focus-visible:border-[#d9d9d9]" : "bg-white hover:border-[#8a8a8a] focus-visible:border-[#8a8a8a]",
    className,
  );

  const inner = (
    <>
      <Image
        alt=""
        aria-hidden="true"
        className="absolute right-[6.09%] top-[14.15%] h-auto w-[4.7%] min-w-[9px] opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
        height={11}
        src={inverse ? "/imgs/ui/sponsor-arrow-white.svg" : "/imgs/ui/sponsor-arrow-grey.svg"}
        width={11}
      />
      <span className="relative block aspect-[166/42] w-[72%]">
        {logo ?? (logoSrc ? <Image alt={logoAlt} className="object-contain" fill sizes="(min-width: 768px) 12rem, 40vw" src={logoSrc} /> : <span className="sr-only">{logoAlt}</span>)}
      </span>
    </>
  );

  if (href) {
    return (
      <a aria-label={logoAlt} className={classes} href={href} rel="noreferrer" target="_blank">
        {inner}
      </a>
    );
  }
  return <div className={classes}>{inner}</div>;
}

type LogoGridProps = {
  sponsors: Array<Omit<SponsorCardProps, "color" | "className">>;
  color?: "default" | "inverse";
  /** Columns from `md` up. Figma uses 4 (home, about) and 5 (in-kind). Below md the grid is 2 columns. */
  columns?: 3 | 4 | 5;
  className?: string;
};

/** Partner logo grid (home "Our trusted partners", about "Sponsors", in-kind sponsors). */
export function LogoGrid({ sponsors, color = "inverse", columns = 4, className }: LogoGridProps) {
  return (
    <ul
      className={clsx(
        "grid grid-cols-2 gap-3 md:gap-5",
        { "md:grid-cols-3": columns === 3, "md:grid-cols-4": columns === 4, "md:grid-cols-5": columns === 5 },
        className,
      )}
    >
      {sponsors.map((sponsor, index) => (
        <li key={`${sponsor.logoAlt}-${index}`}>
          <SponsorCard {...sponsor} color={color} />
        </li>
      ))}
    </ul>
  );
}
