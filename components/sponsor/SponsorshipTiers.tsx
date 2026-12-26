"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import FadeIn from "@/components/animations/FadeIn";
import SponsorCard, { type SponsorLogo } from "./SponsorCard";

const PENDING_DESCRIPTION = "Sponsorship details coming soon.";
const PLACEHOLDER_LOGO: SponsorLogo = {
  name: "Microsoft logo placeholder",
  src: "/images/sponsor/placeholder-logo-microsoft.png",
  width: 836,
  height: 211,
};

/** One sponsor in a tier: its logo and the year it sponsored (shown as "<year> Sponsor"). */
type TierSponsor = {
  logo?: SponsorLogo;
  year: number;
};

type Tier = {
  name: string;
  price?: string;
  description: string;
  /** Panel and accent-bar colour. */
  color: string;
  sponsors: TierSponsor[];
};

/** Title sponsor: the red arrow button cycles through these in order, then wraps. */
const titleTier: Tier = {
  name: "Title sponsor",
  price: "$8,000",
  description: "Title sponsors shape the week students remember. You get the strongest access to competitors with six preliminary judges, four in the finals, six banquet seats, a tailored resume book, and an e-introduction to every team, so your recruiting conversations can start during the event and continue after it. You’re the only partner with an exclusive signature event, and your name on a division and an award ties your company to the competition itself. We also put your brand in front of every competitor, coach, and student in the room: every CaseIT item, a full-page program ad, a 200-word website profile, video and photo socials, and LinkedIn.",
  color: "#111111",
  sponsors: [{ year: 2027 }, { year: 2026 }, { year: 2025 }],
};

const pairedTiers: Tier[] = [
  {
    name: "Platinum sponsor",
    price: "$6,000",
    description: "Platinum is built for companies that want meaningful time with competitors and a brand presence that lasts the whole week. Five preliminary judges, three final-round judges, and five banquet seats put your people in front of students, and a tailored resume book gives you a way to follow up with all of them. Naming rights for a division and an award, a full-page program ad, a 150-word website profile, video and photo socials, a LinkedIn spotlight, and placement on most CaseIT items keep your company visible to the talent you’re meeting.",
    color: "#DEEEFE",
    sponsors: [],
  },
  {
    name: "Gold sponsor",
    price: "$3,000",
    description: "Gold lets your team see students present under pressure, then stay connected after the room clears. Four preliminary judges, two final-round judges, four banquet seats, and a tailored resume book give you a direct look at this year’s competitors. An award in your name, a half-page program ad, a 100-word website profile, photo socials, a LinkedIn spotlight, and logo placement on most items make sure that support is visible.",
    color: "#E7DFC4",
    sponsors: [],
  },
  {
    name: "Silver sponsor",
    price: "$2,000",
    description: "Silver is a way to meet this year’s competitors, judge their work, and stay on their radar. Two preliminary judges and two banquet seats put you in the room, and a non-tailored resume book of competitors and organizing committee members helps you keep in touch. Your name and logo in the program and on select items, a link to your website, photo socials, and a LinkedIn spotlight extend that introduction beyond the event.",
    color: "#D9D9D9",
    sponsors: [],
  },
  {
    name: "Bronze sponsor",
    price: "$1,000",
    description: "Bronze lets you support CaseIT and get a first look at the talent in the room. One preliminary judge seat, one banquet seat, and a non-tailored resume book of competitors and organizing committee members start that relationship. Your name and logo in the program and on select items, photo socials, and a website link give your company a presence at the event.",
    color: "#E7D4C4",
    sponsors: [],
  },
];

/** In-kind cards have no year caption in the design; `year` is kept for consistency. */
const inKindTier: Tier = {
  name: "In-kind sponsor",
  description: PENDING_DESCRIPTION,
  color: "#F3F0F0",
  sponsors: [],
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
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const current = sponsors[index];
  const logo = current.logo ?? PLACEHOLDER_LOGO;
  const transition = reduceMotion ? { duration: 0 } : { duration: SWITCH_DURATION, ease: EASE_OUT };
  const offset = reduceMotion ? 0 : 18;

  const navigate = (step: number) => {
    setDirection(step);
    setIndex((i) => (i + step + sponsors.length) % sponsors.length);
  };

  return (
    <div className="w-full max-w-[19.125rem] self-center md:mr-[5.25rem] md:mt-[2.5625rem] md:shrink-0 md:self-start">
      <div className="relative">
        <SponsorCard aspectRatio="306 / 147" className="overflow-hidden" interactive={false} logo={current.logo}>
          <AnimatePresence custom={direction} initial={false}>
            <motion.span
              animate="visible"
              className="absolute inset-0 flex items-center justify-center"
              exit="exit"
              initial="enter"
              key={index}
              transition={transition}
              variants={{
                enter: (step: number) => ({ opacity: 0, x: `${step * offset}%` }),
                visible: { opacity: 1, x: "0%" },
                exit: (step: number) => ({ opacity: 0, x: `${-step * offset}%` }),
              }}
              custom={direction}
            >
              <span
                className="relative block w-[72%]"
                style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
              >
                <Image
                  alt={logo.name}
                  className="object-contain"
                  fill
                  sizes="(min-width: 768px) 14rem, 60vw"
                  src={logo.src}
                />
              </span>
            </motion.span>
          </AnimatePresence>
        </SponsorCard>
        {index > 0 && (
          <button
            aria-label="Show previous title sponsor"
            className="absolute left-0 top-1/2 flex size-[1.875rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--caseit-red)] text-white before:absolute before:-inset-2 before:content-[''] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={() => navigate(-1)}
            type="button"
          >
            <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24">
              <path d="m15 5-7 7 7 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </button>
        )}
        {sponsors.length > 1 && (
          <button
            aria-label="Show next title sponsor"
            className="absolute right-0 top-1/2 flex h-[1.875rem] w-[1.875rem] -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-[var(--caseit-red)] text-white transition-[filter] duration-200 ease-[cubic-bezier(0,0,0.2,1)] before:absolute before:-inset-2 before:content-[''] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={() => navigate(1)}
            type="button"
          >
            <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24">
              <path d="m9 5 7 7-7 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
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
            {current.logo ? `${current.year} Sponsor` : `${current.year} sponsor details coming soon`}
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
        {tier.name}{tier.price && ` (${tier.price})`}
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
        <p className="mt-4 font-dinText text-sm text-[#595959]">Logos shown are placeholders.</p>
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
                {tier.sponsors.length === 0 && (
                  <li><SponsorCard className="w-full" interactive={false} logo={PLACEHOLDER_LOGO} /></li>
                )}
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
              {inKindTier.sponsors.length === 0 && (
                <li><SponsorCard aspectRatio="150 / 69.5" interactive={false} logo={PLACEHOLDER_LOGO} /></li>
              )}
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
