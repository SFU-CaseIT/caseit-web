import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Figma: components / "CTA link" (490:428)
 *   Color=Default | Inverse  ×  State=Default | Hover
 * Default: 1px border, icon 54×41, label Desktop/body/md (20px DIN Regular), padding 16/20, gap 15.
 * Hover: 4px gradient border. Figma annotation: "try having the gradient enter as a line
 * animating to draw around the entire rectangle", so the border draws clockwise from the
 * top-left corner on hover (ease-out) and disappears instantly on leave.
 *   Default hover gradient: #111 → #be3b35 → #d8c7c7 (left → right)
 *   Inverse hover gradient: #be3b35 → #d8c7c7
 */

type CtaIcon = "network" | "email";

const ICONS: Record<CtaIcon, Record<"default" | "inverse", { src: string; width: number; height: number }>> = {
  network: {
    default: { src: "/imgs/ui/cta-network-black.svg", width: 54, height: 41 },
    inverse: { src: "/imgs/ui/cta-network-white.svg", width: 54, height: 41 },
  },
  email: {
    default: { src: "/imgs/ui/cta-email-black.svg", width: 54, height: 41 },
    // Figma's inverse "Email now" (join Apply panel, 442:2402) uses a 52×37 export of the same envelope.
    inverse: { src: "/imgs/ui/cta-email-white.svg", width: 52, height: 37 },
  },
};

export type CtaLinkProps = {
  href: string;
  children: ReactNode;
  /** "default" = dark text/border for light backgrounds; "inverse" = white for dark backgrounds. */
  color?: "default" | "inverse";
  /** Built-in icon, or any node (rendered in the 54×41 icon slot). */
  icon?: CtaIcon | ReactNode;
  className?: string;
  /** Open in a new tab (external URLs). mailto: links never open a new tab. */
  external?: boolean;
};

export default function CtaLink({
  href,
  children,
  color = "default",
  icon = "network",
  className,
  external,
}: CtaLinkProps) {
  const inverse = color === "inverse";
  const gradientId = inverse ? "cta-link-gradient-inverse" : "cta-link-gradient-default";
  const iconNode =
    typeof icon === "string" && (icon === "network" || icon === "email") ? (
      <Image alt="" aria-hidden="true" {...ICONS[icon][color]} />
    ) : (
      icon
    );

  const content = (
    <>
      <span aria-hidden="true" className={clsx("pointer-events-none absolute inset-0 border", inverse ? "border-white" : "border-[#111111]", "transition-opacity duration-0 group-hover:opacity-0 group-focus-visible:opacity-0")} />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            {inverse ? (
              <>
                <stop offset="0" stopColor="#be3b35" />
                <stop offset="1" stopColor="#d8c7c7" />
              </>
            ) : (
              <>
                <stop offset="0" stopColor="#111111" />
                <stop offset="0.5" stopColor="#be3b35" />
                <stop offset="1" stopColor="#d8c7c7" />
              </>
            )}
          </linearGradient>
        </defs>
        {/* Stroke is 8px but the svg clips its outer half, leaving the 4px Figma border inside the box. */}
        <rect
          className="fill-none opacity-0 [stroke-dasharray:1_1] [stroke-dashoffset:1] [stroke-width:8px] [transition:none] [vector-effect:non-scaling-stroke] group-hover:opacity-100 group-hover:[stroke-dashoffset:0] group-hover:[transition:stroke-dashoffset_500ms_cubic-bezier(0,0,0.2,1)] group-focus-visible:opacity-100 group-focus-visible:[stroke-dashoffset:0] motion-reduce:group-hover:[transition:none]"
          height="100%"
          pathLength={1}
          stroke={`url(#${gradientId})`}
          width="100%"
        />
      </svg>
      <span className="relative flex h-[41px] w-[54px] shrink-0 items-center justify-center">{iconNode}</span>
      <span className={clsx("relative whitespace-nowrap font-dinText text-[20px] leading-normal", inverse ? "text-white" : "text-[#111111]")}>
        {children}
      </span>
    </>
  );

  const classes = clsx(
    "group relative inline-flex items-center gap-[15px] px-5 py-4 focus-visible:outline-none",
    className,
  );

  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link className={classes} href={href}>
        {content}
      </Link>
    );
  }
  return (
    <a className={classes} href={href} {...(external && !href.startsWith("mailto:") ? { rel: "noreferrer", target: "_blank" } : {})}>
      {content}
    </a>
  );
}
