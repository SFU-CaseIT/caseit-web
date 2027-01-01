import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Figma: components / "CTA link" (490:428). The one outline button used across the
 * public pages: 1px border, icon, label 20px DIN, padding 16/20, gap 15.
 * Hover keeps the border and fills the box faintly: white on dark backgrounds,
 * black on light or red ones.
 */

type CtaIcon = "network" | "email";
type CtaColor = "default" | "inverse" | "accent";

const ICONS: Record<CtaIcon, Record<"dark" | "light", { src: string; width: number; height: number }>> = {
  network: {
    dark: { src: "/imgs/ui/cta-network-black.svg", width: 54, height: 41 },
    light: { src: "/imgs/ui/cta-network-white.svg", width: 54, height: 41 },
  },
  email: {
    dark: { src: "/imgs/ui/cta-email-black.svg", width: 54, height: 41 },
    light: { src: "/imgs/ui/cta-email-white.svg", width: 52, height: 37 },
  },
};

const COLORS: Record<CtaColor, string> = {
  /** Light backgrounds. */
  default: "border-ink text-ink hover:bg-black/10 focus-visible:outline-[#111111]",
  /** Dark backgrounds. */
  inverse: "border-white text-white hover:bg-white/10 focus-visible:outline-white",
  /** The red gradient. */
  accent: "border-white text-white hover:bg-black/15 focus-visible:outline-white",
};

export type CtaLinkProps = {
  href: string;
  children: ReactNode;
  color?: CtaColor;
  /** Built-in icon, or any node (rendered in the icon slot). */
  icon?: CtaIcon | ReactNode;
  className?: string;
  /** Override the default gap between the icon and label. */
  gapClassName?: string;
  /** Override the icon slot classes. */
  iconClassName?: string;
  /** Open in a new tab (external URLs). mailto: links never open a new tab. */
  external?: boolean;
};

export default function CtaLink({
  href,
  children,
  color = "default",
  icon = "network",
  className,
  gapClassName = "gap-[0.625rem]",
  iconClassName = "flex h-[2.5625rem] w-[3.375rem] shrink-0 items-center justify-center",
  external,
}: CtaLinkProps) {
  const content = (
    <>
      <span aria-hidden="true" className={iconClassName}>
        {typeof icon === "string" && icon in ICONS ? (
          <Image alt="" {...ICONS[icon as CtaIcon][color === "default" ? "dark" : "light"]} />
        ) : (
          icon
        )}
      </span>
      <span className="sm:whitespace-nowrap">{children}</span>
    </>
  );

  const classes = clsx(
    "inline-flex items-center border px-5 py-4 text-left font-dinText text-xl leading-[1.3] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    gapClassName,
    COLORS[color],
    className,
  );

  if (href.startsWith("/") || href.startsWith("#")) {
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
