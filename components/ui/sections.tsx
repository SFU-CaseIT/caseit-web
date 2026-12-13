import clsx from "clsx";
import Image from "next/image";
import type { ReactNode } from "react";
import CtaLink from "./CtaLink";
import { textStyles } from "./typography";

/* ------------------------------------------------------------------ MediaTextRow
 * Image + text side by side. Figma draws two versions:
 *   layout "beside" — about-revised OC rows (505:4286): image 515×243 (OC image), heading
 *     Desktop/h1 40 + body Desktop/body/md 20 to the right, gap 40/12.
 *   layout "above"  — sponsorship-revised "Why sponsor" rows (505:4009): heading
 *     Desktop/display/lg 56 above, then image 435×333 + body Desktop/body/lg 24, gap 40.
 */
type MediaTextRowProps = {
  heading: string;
  media: ReactNode;
  children: ReactNode;
  layout?: "beside" | "above";
  className?: string;
};

export function MediaTextRow({ heading, media, children, layout = "beside", className }: MediaTextRowProps) {
  if (layout === "above") {
    return (
      <section className={clsx("flex flex-col gap-10 text-black", className)}>
        <h2 className={textStyles["display-lg"]}>{heading}</h2>
        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          <div className="w-full md:w-[48%] md:shrink-0">{media}</div>
          <div className={clsx(textStyles["body-lg"], "md:max-w-[28.5rem]")}>{children}</div>
        </div>
      </section>
    );
  }
  return (
    <section className={clsx("flex flex-col gap-6 md:flex-row md:items-start md:gap-10", className)}>
      <div className="w-full md:w-[49%] md:shrink-0">{media}</div>
      <div className="flex flex-col gap-3">
        <h3 className={clsx(textStyles.h1, "text-black")}>{heading}</h3>
        <div className={clsx(textStyles["body-md"], "text-[#111111]")}>{children}</div>
      </div>
    </section>
  );
}

/** Grey placeholder box used in Figma where photos are still to come (#d9d9d9). */
export function ImagePlaceholder({ aspectRatio = "435 / 333", className }: { aspectRatio?: string; className?: string }) {
  return <div aria-hidden="true" className={clsx("w-full bg-[#d9d9d9]", className)} style={{ aspectRatio }} />;
}

/* ------------------------------------------------------------------ ContactPrompt
 * compete-revised "Interested in bringing your university to CaseIT?" (541:613) and
 * sponsorship-revised "Let's talk about your benefits" (505:4016).
 * Heading Desktop/display/lg 56, gap 40; 143px round photo, gap 56; body Desktop/body/md 20;
 * then a CTA link "Email now". (Sponsor's photo is smaller and its copy wraps narrower; see audit.)
 */
type ContactPromptProps = {
  heading: string;
  photoSrc?: string;
  photoAlt?: string;
  children: ReactNode;
  ctaHref: string;
  ctaLabel?: string;
  className?: string;
};

export function ContactPrompt({ heading, photoSrc, photoAlt = "", children, ctaHref, ctaLabel = "Email now", className }: ContactPromptProps) {
  return (
    <section className={clsx("flex flex-col gap-10 text-black", className)}>
      <h2 className={textStyles["display-lg"]}>{heading}</h2>
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-14">
        <span className="relative block size-[143px] shrink-0 overflow-hidden rounded-full bg-[#d9d9d9]">
          {photoSrc && <Image alt={photoAlt} className="object-cover" fill sizes="143px" src={photoSrc} />}
        </span>
        <div className="flex flex-col items-start gap-10">
          <div className={clsx(textStyles["body-md"], "max-w-[47rem]")}>{children}</div>
          <CtaLink href={ctaHref} icon="email">
            {ctaLabel}
          </CtaLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ CtaPanel
 * join-revised "Apply" (442:2453). #111 panel, radius 12, padding 48 / 224, gap 40, centred.
 * Heading Desktop/display/lg 56 white, body Desktop/body/sm 15, inverse CTA link.
 */
export function CtaPanel({ heading, children, ctaHref, ctaLabel = "Email now", ctaIcon = "email", className }: { heading: string; children: ReactNode; ctaHref: string; ctaLabel?: string; ctaIcon?: "email" | "network"; className?: string }) {
  return (
    <section className={clsx("flex flex-col items-center gap-10 rounded-[12px] bg-[#111111] px-6 py-12 text-center text-white md:px-[clamp(3rem,17.5vw,14rem)]", className)}>
      <h2 className={textStyles["display-lg"]}>{heading}</h2>
      <div className={clsx(textStyles["body-md"], "max-w-[19.3rem]")}>{children}</div>
      <CtaLink color="inverse" href={ctaHref} icon={ctaIcon}>
        {ctaLabel}
      </CtaLink>
    </section>
  );
}

/* ------------------------------------------------------------------ SponsorTierCard
 * Tier panels with a 5px accent rule down the left, 20px from the panel.
 *   caseit-2027-revised "Our sponsors" (505:3976 …): panel padding 40, logo card + tier label
 *     (Desktop/h5 20) + sponsor name (Desktop/h1 40), body Desktop/body/sm 15.
 *   sponsorship-revised "Sponsorship Tiers" (296:230 …): tier title Desktop/h1 40, body 20,
 *     logos with "2027 Sponsor" captions (Desktop/body/xs 14).
 * Both share the colours below. The "title" tier is dark; the rule matches the panel, except
 * title (#111 rule on #111) and in-kind (#f3f0f0).
 */
export const TIER_STYLES = {
  title: { panel: "bg-[#111111] text-white", rule: "bg-[#111111]" },
  platinum: { panel: "bg-[#deeefe] text-[#111111]", rule: "bg-[#deeefe]" },
  gold: { panel: "bg-[#e7dfc4] text-[#111111]", rule: "bg-[#e7dfc4]" },
  silver: { panel: "bg-[#d9d9d9] text-[#111111]", rule: "bg-[#d9d9d9]" },
  bronze: { panel: "bg-[#e7d4c4] text-[#111111]", rule: "bg-[#e7d4c4]" },
  inkind: { panel: "bg-[#f3f0f0] text-[#111111]", rule: "bg-[#f3f0f0]" },
} as const;

export type SponsorTier = keyof typeof TIER_STYLES;

type SponsorTierCardProps = {
  tier: SponsorTier;
  /** Tier title, e.g. "Platinum sponsor". */
  title: string;
  children?: ReactNode;
  /** Logos / sponsor cards area. */
  logos?: ReactNode;
  /** "row" puts the logos beside the copy (title & in-kind tiers); "stack" puts them under it. */
  layout?: "row" | "stack";
  className?: string;
};

export function SponsorTierCard({ tier, title, children, logos, layout = "stack", className }: SponsorTierCardProps) {
  const s = TIER_STYLES[tier];
  return (
    <div className={clsx("flex gap-5", className)}>
      <span aria-hidden="true" className={clsx("w-[5px] shrink-0", s.rule)} />
      <section className={clsx("flex flex-1 gap-8 p-[clamp(1.5rem,3vw,2.5rem)]", layout === "row" ? "flex-col md:flex-row md:items-center md:justify-between" : "flex-col", s.panel)}>
        <div className="flex max-w-[31rem] flex-col gap-5">
          <h3 className={textStyles.h1}>{title}</h3>
          {children && <div className={textStyles["body-md"]}>{children}</div>}
        </div>
        {logos}
      </section>
    </div>
  );
}
