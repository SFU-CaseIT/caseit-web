"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import FadeIn from "@/components/animations/FadeIn";
import SponsorCard, { type SponsorLogo } from "./SponsorCard";

// Placeholder logo from the Figma file. Swap in real sponsor logos here.
const placeholder: SponsorLogo = {
  name: "Microsoft",
  src: "/images/sponsor/placeholder-logo-microsoft.png",
  width: 836,
  height: 211,
};

const LOREM_LONG =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget pulvinar sapien. Praesent consequat massa mi, in dictum dolor facilisis nec. Phasellus ligula odio, dictum sit amet faucibus non, blandit vel elit.";
const LOREM_SHORT =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget pulvinar sapien.";

/** One sponsor in a tier: its logo and the year it sponsored (shown as "<year> Sponsor"). */
type TierSponsor = {
  logo: SponsorLogo;
  year: number;
};

type Tier = {
  name: string;
  description: string;
  /** Panel and accent-bar colour. */
  color: string;
  sponsors: TierSponsor[];
};

// TODO(sponsor data): replace the placeholder logos and years below with real sponsors.
// Each entry is { logo, year }. `logo` is a SponsorLogo ({ name, src, width, height }):
// put the image in /public/images/sponsor/ and use its pixel width/height; `name` is
// the alt text. The caption under each card reads "<year> Sponsor".

/** Title sponsor: the red arrow button cycles through these in order, then wraps. */
const titleTier: Tier = {
  name: "Title sponsor",
  description: LOREM_LONG,
  color: "#111111",
  sponsors: [
    { logo: placeholder, year: 2027 },
    { logo: placeholder, year: 2026 },
    { logo: placeholder, year: 2025 },
  ],
};

const pairedTiers: Tier[] = [
  {
    name: "Platinum sponsor",
    description: LOREM_SHORT,
    color: "#DEEEFE",
    sponsors: [
      { logo: placeholder, year: 2027 },
      { logo: placeholder, year: 2027 },
    ],
  },
  {
    name: "Gold sponsor",
    description: LOREM_SHORT,
    color: "#E7DFC4",
    sponsors: [
      { logo: placeholder, year: 2027 },
      { logo: placeholder, year: 2027 },
    ],
  },
  {
    name: "Silver sponsor",
    description: LOREM_SHORT,
    color: "#D9D9D9",
    sponsors: [
      { logo: placeholder, year: 2027 },
      { logo: placeholder, year: 2027 },
    ],
  },
  {
    name: "Bronze sponsor",
    description: LOREM_SHORT,
    color: "#E7D4C4",
    sponsors: [
      { logo: placeholder, year: 2027 },
      { logo: placeholder, year: 2027 },
    ],
  },
];

/** In-kind cards have no year caption in the design; `year` is kept for consistency. */
const inKindTier: Tier = {
  name: "In-kind sponsor",
  description: LOREM_LONG,
  color: "#F3F0F0",
  sponsors: Array.from({ length: 6 }, () => ({ logo: placeholder, year: 2027 })),
};

const EASE_OUT = [0, 0, 0.2, 1] as const;
const SWITCH_DURATION = 0.45;

/**
 * Title sponsor card with the red arrow button on its right edge. The button shows
 * the next title sponsor: the current logo slides/fades out to the left while the
 * next slides in from the right, and the year caption below crossfades.
 * Switches instantly under prefers-reduced-motion.
 */
function TitleSponsorSwitcher({ sponsors }: { sponsors: TierSponsor[] }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = sponsors[index];
  const transition = reduceMotion ? { duration: 0 } : { duration: SWITCH_DURATION, ease: EASE_OUT };
  const offset = reduceMotion ? "0%" : "18%";

  return (
    <div className="w-full max-w-[19.125rem] self-center md:mr-[5.25rem] md:mt-[2.5625rem] md:shrink-0 md:self-start">
      <div className="relative">
        <SponsorCard aspectRatio="306 / 147" className="overflow-hidden" interactive={false} logo={current.logo}>
          <AnimatePresence initial={false}>
            <motion.span
              animate={{ opacity: 1, x: "0%" }}
              className="absolute inset-0 flex items-center justify-center"
              exit={{ opacity: 0, x: `-${offset}` }}
              initial={{ opacity: 0, x: offset }}
              key={index}
              transition={transition}
            >
              <span
                className="relative block w-[72%]"
                style={{ aspectRatio: `${current.logo.width} / ${current.logo.height}` }}
              >
                <Image
                  alt={current.logo.name}
                  className="object-contain"
                  fill
                  sizes="(min-width: 768px) 14rem, 60vw"
                  src={current.logo.src}
                />
              </span>
            </motion.span>
          </AnimatePresence>
        </SponsorCard>
        {sponsors.length > 1 && (
          // Red arrow badge on the card's right edge, as drawn in Figma.
          <button
            aria-label="Show next title sponsor"
            className="absolute right-0 top-1/2 flex h-[1.875rem] w-[1.875rem] -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-[var(--caseit-red)] text-white transition-[filter] duration-200 ease-[cubic-bezier(0,0,0.2,1)] before:absolute before:-inset-2 before:content-[''] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={() => setIndex((i) => (i + 1) % sponsors.length)}
            type="button"
          >
            <svg aria-hidden="true" className="h-[0.9375rem] w-2" fill="none" viewBox="0 0 8 15">
              <path d="M1 1l6 6.5L1 14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
      {/* Year caption, same style as the paired tiers' captions. */}
      <p aria-live="polite" className="mt-[1.625rem] grid justify-items-center font-dinText text-sm leading-none text-white">
        <AnimatePresence initial={false}>
          <motion.span
            animate={{ opacity: 1 }}
            className="[grid-area:1/1]"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            key={index}
            transition={transition}
          >
            {current.year} Sponsor
          </motion.span>
        </AnimatePresence>
      </p>
    </div>
  );
}

/** A tier panel with the thin accent bar to its left. */
function TierPanel({
  color,
  className = "",
  children,
}: {
  color: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 md:gap-[1.3125rem]">
      <span aria-hidden="true" className="w-[0.3125rem] shrink-0" style={{ backgroundColor: color }} />
      <div
        className={`min-w-0 flex-1 px-6 pb-10 pt-8 md:px-9 md:pt-[2.375rem] ${className}`}
        style={{ backgroundColor: color }}
      >
        {children}
      </div>
    </div>
  );
}

function TierHeading({ tier, dark = false }: { tier: Tier; dark?: boolean }) {
  return (
    <>
      <h3 className={`font-din text-[2rem] font-medium leading-[1.3] md:text-[2.5rem] ${dark ? "text-white" : "text-black"}`}>
        {tier.name}
      </h3>
      <p
        className={`mt-4 font-dinText text-lg leading-[1.3] md:ml-0.5 md:mt-[1.4375rem] md:text-xl ${dark ? "text-white" : "text-black"}`}
      >
        {tier.description}
      </p>
    </>
  );
}

export default function SponsorshipTiers() {
  return (
    <section
      aria-labelledby="sponsorship-tiers-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[69.75rem] text-black"
      data-header-theme="light"
    >
      <FadeIn inView>
        <h2
          className="font-din text-[clamp(2.25rem,4.375vw,3.5rem)] font-medium leading-[1.3] md:pl-[0.4375rem]"
          id="sponsorship-tiers-title"
        >
          Sponsorship Tiers
        </h2>
      </FadeIn>

      <div className="mt-10 flex flex-col gap-6 md:mt-14">
        {/* Title sponsor */}
        <TierPanel className="md:min-h-[19.6875rem]" color={titleTier.color}>
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-8">
            <div className="md:max-w-[31.25rem]">
              <TierHeading dark tier={titleTier} />
            </div>
            <TitleSponsorSwitcher sponsors={titleTier.sponsors} />
          </div>
        </TierPanel>

        {/* Platinum, Gold, Silver, Bronze */}
        <div className="grid gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-[1.625rem]">
          {pairedTiers.map((tier) => (
            <TierPanel className="md:min-h-[24.8125rem] md:pb-[3.3rem]" color={tier.color} key={tier.name}>
              <div className="md:max-w-[24.5rem]">
                <TierHeading tier={tier} />
              </div>
              <ul className="mt-8 grid max-w-[26.75rem] grid-cols-2 gap-x-[clamp(1rem,3.7vw,2.97rem)] md:ml-2 md:mt-11">
                {tier.sponsors.map((sponsor, index) => (
                  <li className="flex flex-col items-center" key={`${tier.name}-${index}`}>
                    <SponsorCard className="w-full" interactive={false} logo={sponsor.logo} />
                    <p className="mt-[1.625rem] font-dinText text-sm leading-none text-black">{sponsor.year} Sponsor</p>
                  </li>
                ))}
              </ul>
            </TierPanel>
          ))}
        </div>

        {/* In-kind */}
        <TierPanel className="md:min-h-[19.6875rem]" color={inKindTier.color}>
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-10">
            <div className="md:max-w-[30.375rem]">
              <TierHeading tier={inKindTier} />
            </div>
            <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:mr-[0.6875rem] md:mt-[2.625rem] md:max-w-[29.5625rem] md:shrink-0">
              {inKindTier.sponsors.map((sponsor, index) => (
                <li key={`in-kind-${index}`}>
                  <SponsorCard
                    aspectRatio="150 / 69.5"
                    interactive={false}
                    logo={sponsor.logo}
                    sizes="(min-width: 768px) 9rem, 40vw"
                  />
                </li>
              ))}
            </ul>
          </div>
        </TierPanel>
      </div>
    </section>
  );
}
