import clsx from "clsx";
import Image from "next/image";
import type { ReactNode } from "react";
import { textStyles } from "./typography";

/*
 * Repeated card patterns from the revised Figma frames. None of these is a Figma component
 * yet; each comment names the frame and node it was built from.
 */

function Avatar({ src, alt, size, className }: { src?: string; alt: string; size: number; className?: string }) {
  return (
    <span className={clsx("relative block shrink-0 overflow-hidden rounded-full bg-[#d9d9d9]", className)} style={{ width: size, height: size }}>
      {src && <Image alt={alt} className="object-cover" fill sizes={`${size}px`} src={src} />}
    </span>
  );
}

/* ------------------------------------------------------------------ NumberedCard
 * compete-revised "What competing involves" (440:2144 … 440:2158)
 * #f3f0f0, radius 12, 377×365. Number DIN Cond Bold 45 + 4px #111 rule to the right edge,
 * title DIN Cond Medium 30, body DIN Regular 17 (both off the type scale; see audit).
 */
export function NumberedCard({ number, title, children, className }: { number: number | string; title: string; children: ReactNode; className?: string }) {
  return (
    <article className={clsx("flex min-h-[22.8rem] flex-col rounded-[12px] bg-[#f3f0f0] pb-10 pl-[6px] pt-4", className)}>
      <div className="flex items-center gap-3">
        <span className="font-din text-[45px] font-medium leading-none text-[#111111]">{number}</span>
        <span aria-hidden="true" className="h-1 flex-1 bg-[#111111]" />
      </div>
      <div className="mt-16 px-[clamp(1.5rem,4vw,3.5rem)]">
        <h3 className="font-din text-[24px] font-medium leading-normal text-[#111111] md:text-[30px]">{title}</h3>
        <p className={clsx("mt-3 text-[#111111]", textStyles["body-md"])}>{children}</p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ ProcessStep(s)
 * compete-revised "Process" (505:4279). White card, 1.5px #111 border, radius 12, padding 32/20,
 * gap 39. 56px black number circle (DIN Cond Bold 26 white). Title DIN Cond Medium 20,
 * body DIN Regular 14. Cards are joined by a 2px #8a8a8a dashed line (dash 6, gap 4).
 */
export function ProcessStep({ number, title, children, className }: { number: number | string; title: string; children: ReactNode; className?: string }) {
  return (
    <article className={clsx("flex flex-col gap-[39px] rounded-[12px] border-[1.5px] border-[#111111] bg-white px-5 py-8", className)}>
      <span className="grid size-14 place-items-center rounded-full bg-black font-din text-[26px] font-medium leading-none text-white">{number}</span>
      <div className="flex flex-col gap-[15px] text-[#111111]">
        <h3 className={textStyles.h5}>{title}</h3>
        <div className={textStyles["body-md"]}>{children}</div>
      </div>
    </article>
  );
}

export function ProcessSteps({ steps, className }: { steps: Array<{ title: string; body: ReactNode }>; className?: string }) {
  return (
    <ol className={clsx("grid gap-6 md:flex md:items-stretch md:gap-0", className)}>
      {steps.map((step, i) => (
        <li className="contents md:flex md:flex-1 md:items-center" key={step.title}>
          {i > 0 && (
            <span aria-hidden="true" className="hidden h-0 w-[clamp(2rem,6vw,4.5rem)] shrink-0 border-t-2 border-dashed border-[#8a8a8a] md:block" />
          )}
          <ProcessStep className="h-full md:flex-1" number={i + 1} title={step.title}>
            {step.body}
          </ProcessStep>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ TestimonialCard
 * variant "spotlight": compete-revised "Competitor Spotlights" (443:2721) — #141414, radius 12,
 *   padding 20, gap 22, 56px avatar, quote 15 (body/sm), name DIN Cond Medium 15, meta 12 (#fefefe).
 * variant "host": join-revised "Testimonials" (505:4271) — #5f5f5f, radius 8, padding 40/45/49/33,
 *   111px avatar beside text, quote 15 (body/sm), name 18 (h6).
 */
type TestimonialCardProps = {
  quote: string;
  name: string;
  meta?: string;
  avatarSrc?: string;
  variant?: "spotlight" | "host";
  className?: string;
};

export function TestimonialCard({ quote, name, meta, avatarSrc, variant = "spotlight", className }: TestimonialCardProps) {
  if (variant === "host") {
    return (
      <figure className={clsx("flex items-center gap-6 rounded-[8px] bg-[#5f5f5f] pb-[49px] pl-[33px] pr-[45px] pt-10 text-white", className)}>
        <Avatar alt="" size={111} src={avatarSrc} className="!bg-black" />
        <div className="flex flex-col gap-3">
          <blockquote className={textStyles["body-md"]}>{quote}</blockquote>
          <figcaption className={textStyles.h6}>
            {name}
            {meta ? `, ${meta}` : null}
          </figcaption>
        </div>
      </figure>
    );
  }
  return (
    <figure className={clsx("flex flex-col gap-[22px] rounded-[12px] bg-[#141414] p-5 text-white", className)}>
      <Avatar alt="" size={56} src={avatarSrc} className="!bg-[#3a3a3a]" />
      <blockquote className={textStyles["body-md"]}>{quote}</blockquote>
      <figcaption className="flex flex-col gap-[5px] font-din font-medium leading-normal">
        <span className="text-[15px]">{name}</span>
        {meta && <span className="text-[13px] text-[#fefefe] md:text-[14px]">{meta}</span>}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ PositionCard
 * join-revised "Positions" (541:614). #f3f0f0, radius 16, padding 24, gap 24.
 * Title DIN Cond Medium 24 (unstyled), body DIN Regular 13 (Mobile/body/sm size, unstyled).
 */
export function PositionCard({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <article className={clsx("flex items-start gap-6 rounded-[16px] bg-[#f3f0f0] p-6 text-[#111111]", className)}>
      <h3 className="whitespace-nowrap font-din text-[24px] font-medium leading-normal">{title}</h3>
      <p className={clsx("max-w-[16rem]", textStyles["body-md"])}>{children}</p>
    </article>
  );
}

/* ------------------------------------------------------------------ PortfolioCard
 * join-revised "Portfolios" (442:2360 + 443:2686). #f3f0f0, radius 16, 251×379.
 * Network icon on top, title DIN Cond Medium 24, body DIN Regular 13, centred.
 */
export function PortfolioCard({ icon, title, children, className }: { icon?: ReactNode; title: string; children: ReactNode; className?: string }) {
  return (
    <article className={clsx("flex flex-col items-center rounded-[16px] bg-[#f3f0f0] px-7 pb-8 pt-10 text-center text-[#111111]", className)}>
      <div className="grid h-20 place-items-center">{icon}</div>
      <h3 className="mt-5 font-din text-[24px] font-medium leading-normal">{title}</h3>
      <p className={clsx("mt-4", textStyles["body-md"])}>{children}</p>
    </article>
  );
}

/* ------------------------------------------------------------------ FaqItem
 * contact-revised "Frequently Asked Questions" (505:3994). White, 1px #e0d8d8 border, 6px
 * #be3b35 bar on the left, gap 26. Question DIN Cond Medium 18 (h6 size, unstyled), answer 14.
 * Static (always open) in Figma, unlike components/faq.tsx which is an accordion.
 */
export function FaqItem({ question, children, className }: { question: string; children: ReactNode; className?: string }) {
  return (
    <div className={clsx("flex items-stretch gap-[26px] border border-[#e0d8d8] bg-white", className)}>
      <span aria-hidden="true" className="w-[6px] shrink-0 bg-[#be3b35]" />
      <div className="flex flex-col gap-[9px] py-6 pr-6 text-[#111111]">
        <h3 className={textStyles.h6}>{question}</h3>
        <div className={textStyles["body-md"]}>{children}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ LocationCard + CategoryLegend
 * caseit-2027-revised "Vancouver Field Guide" (499:3543, 499:3544…). 1px #d9d9d9 border,
 * radius 4, padding 16/12, gap 16, 86×81 thumbnail. Name Desktop/h4 22, category Desktop/body/xs
 * 14 with a 10px dot.
 */
export const LOCATION_CATEGORIES = {
  competition: { label: "Competition Locations", color: "#be3b35" },
  coffee: { label: "Coffee & Quick Eats", color: "#346bda" },
  // Figma uses the same blue for "Coffee" and "DiscoverIT" (see audit); kept as drawn.
  discoverit: { label: "DiscoverIT & Attractions", color: "#346bda" },
} as const;

export type LocationCategory = keyof typeof LOCATION_CATEGORIES;

function CategoryDot({ category }: { category: LocationCategory }) {
  return <span aria-hidden="true" className="size-[10px] shrink-0 rounded-full" style={{ background: LOCATION_CATEGORIES[category].color }} />;
}

export function CategoryLegend({ className }: { className?: string }) {
  return (
    <ul className={clsx("flex flex-wrap gap-x-5 gap-y-3", className)}>
      {(Object.keys(LOCATION_CATEGORIES) as LocationCategory[]).map((key) => (
        <li className={clsx("flex items-center gap-3 text-[#111111]", textStyles["body-sm"])} key={key}>
          <CategoryDot category={key} />
          {LOCATION_CATEGORIES[key].label}
        </li>
      ))}
    </ul>
  );
}

export function LocationCard({ name, category, imageSrc, className }: { name: string; category: LocationCategory; imageSrc?: string; className?: string }) {
  return (
    <article className={clsx("flex items-start gap-4 rounded-[4px] border border-[#d9d9d9] px-3 py-4", className)}>
      <span className="relative block h-[81px] w-[86px] shrink-0 bg-[#d9d9d9]">
        {imageSrc && <Image alt="" className="object-cover" fill sizes="86px" src={imageSrc} />}
      </span>
      <div className="flex flex-col gap-[9px]">
        <h3 className={clsx(textStyles.h4, "text-[#111111]")}>{name}</h3>
        <p className={clsx("flex items-center gap-3 text-[#111111]", textStyles["body-sm"])}>
          <CategoryDot category={category} />
          {LOCATION_CATEGORIES[category].label}
        </p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ WelcomeCard
 * caseit-2027-revised "Welcome from the chair" / "Welcome from Team Hosts" (505:3988, 505:3990).
 * White panel, padding 56, gap 64. Media is a 196px circle photo (chair) or an OC image (hosts).
 * Heading Desktop/h1 40, quote Desktop/body/md 20, signature Desktop/h6 18.
 */
export function WelcomeCard({ title, media, children, signature, className }: { title: string; media: ReactNode; children: ReactNode; signature?: string; className?: string }) {
  return (
    <article className={clsx("flex flex-col gap-8 bg-white p-[clamp(1.5rem,4vw,3.5rem)] md:flex-row md:items-center md:gap-16", className)}>
      <div className="shrink-0">{media}</div>
      <div className="flex flex-col gap-3 text-[#111111]">
        <h3 className={textStyles.h1}>{title}</h3>
        <div className={textStyles["body-md"]}>{children}</div>
        {signature && <p className={textStyles.h6}>{signature}</p>}
      </div>
    </article>
  );
}

export function CircleImage({ src, alt, size = 196 }: { src?: string; alt: string; size?: number }) {
  return <Avatar alt={alt} size={size} src={src} />;
}

/* ------------------------------------------------------------------ MapLabel
 * Red label tags: home map "CaseIT" pin (499:3496) and about globe "Simon Fraser University"
 * (242:9767). #be3b35, white Desktop/h5 20. Radius differs between the two in Figma (see audit);
 * this uses 4px.
 */
export function MapLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={clsx("inline-flex items-center rounded-[4px] bg-[#be3b35] px-5 py-2 text-white", textStyles.h5, className)}>{children}</span>;
}
