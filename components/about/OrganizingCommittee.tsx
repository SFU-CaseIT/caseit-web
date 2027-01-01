"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { contentGapLg, headingGap } from "@/components/ui/spacing";
import { textStyles } from "@/components/ui/typography";

const EASE_OUT = [0, 0, 0.2, 1] as const;

type Photo = {
  src: string;
  alt: string;
  /** CSS object-position, matched to the Figma crop. */
  position?: string;
};

const committeePhoto: Photo = {
  src: "/imgs/about/oc/oc-all.webp",
  alt: "The 2027 CaseIT Organizing Committee on the stairs",
  position: "50% 38%",
};

const teams: { name: string; description: string; photo: Photo }[] = [
  {
    name: "Management",
    description:
      "Management leads the organizing committee and sets the direction for CaseIT. The team coordinates portfolios and keeps planning on track across the competition.",
    photo: {
      src: "/imgs/about/oc/oc-management.webp",
      alt: "The CaseIT 2027 Management team",
      position: "50% 42%",
    },
  },
  {
    name: "Operations",
    description:
      "Operations runs the logistics behind CaseIT. From hotels and venues to travel, meals, and transportation, the team makes sure every competitor, judge, and guest has a smooth week in Vancouver, so everyone can focus on the competition.",
    photo: {
      src: "/imgs/about/oc/oc-operations.webp",
      alt: "The CaseIT 2027 Operations team",
      position: "50% 28%",
    },
  },
  {
    name: "Competition Execution",
    description:
      "Competition Execution runs the competition itself. The team develops the cases, recruits judges, builds the schedule, and runs competition week events, and works with our team hosts to make sure every university team is supported from arrival to the awards banquet.",
    photo: {
      src: "/imgs/about/oc/oc-competition-execution.webp",
      alt: "The CaseIT 2027 Competition Execution team",
      position: "50% 50%",
    },
  },
  {
    name: "Marketing",
    description:
      "Marketing shapes how the world sees CaseIT. Through social media, design, our website, and outreach, the team shares the CaseIT story with competitors, sponsors, and the SFU community before, during, and after competition week.",
    photo: {
      src: "/imgs/about/oc/oc-marketing.webp",
      alt: "The CaseIT 2027 Marketing team",
      position: "50% 0%",
    },
  },
];

function NextIcon({ size }: { size: "lg" | "sm" }) {
  return size === "lg" ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" className="block size-[2.552rem]" height={40.8333} src="/svgs/about/oc-next-lg.svg" width={40.8333} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" className="block size-[1.2677rem]" height={20.2825} src="/svgs/about/oc-next-sm.svg" width={20.2825} />
  );
}

/**
 * Photo frame with Figma's red "next" button. With more than one photo the
 * button cross-fades to the next one; with a single photo the button is
 * hidden (Figma's interaction data was not readable, see report).
 */
function CommitteeImage({
  photos,
  label,
  size,
  sizes,
}: {
  photos: Photo[];
  label: string;
  size: "lg" | "sm";
  sizes: string;
}) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const photo = photos[index];
  const canCycle = photos.length > 1;

  return (
    <div
      className={`relative w-full overflow-hidden bg-grey-100 ${
        size === "lg" ? "aspect-[1045/490]" : "aspect-[515/243.39]"
      }`}
    >
      <AnimatePresence initial={false}>
        <motion.div
          animate={{ opacity: 1 }}
          className="absolute inset-0"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          key={photo.src}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE_OUT }}
        >
          <Image
            alt={photo.alt}
            className="object-cover"
            fill
            sizes={sizes}
            src={photo.src}
            style={{ objectPosition: photo.position }}
          />
        </motion.div>
      </AnimatePresence>
      {canCycle && (
        <button
          aria-label={`Previous ${label} photo`}
          className="absolute left-[3.1%] top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-[filter] hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          onClick={() => setIndex((current) => (current - 1 + photos.length) % photos.length)}
          type="button"
        >
          <span className="rotate-180"><NextIcon size={size} /></span>
        </button>
      )}
      {canCycle && (
        <button
          aria-label={`Next ${label} photo`}
          className={`absolute top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-[filter] hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${
            size === "lg" ? "right-[3.1%]" : "right-[2.2%]"
          }`}
          onClick={() => setIndex((current) => (current + 1) % photos.length)}
          type="button"
        >
          <NextIcon size={size} />
        </button>
      )}
    </div>
  );
}

export default function OrganizingCommittee() {
  return (
    <div className={`${headingGap} flex flex-col ${contentGapLg}`}>
      <CommitteeImage
        label="Organizing Committee"
        photos={[committeePhoto, ...teams.map((team) => team.photo)]}
        size="lg"
        sizes="(min-width: 1120px) 1045px, 100vw"
      />
      {teams.map((team) => (
        <article
          className="grid items-start gap-5 md:grid-cols-[515fr_485fr] md:gap-10"
          key={team.name}
        >
          <CommitteeImage
            label={team.name}
            photos={[team.photo]}
            size="sm"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="flex flex-col gap-3">
            <h3 className={textStyles["h1"]}>
              {team.name}
            </h3>
            <p className="font-dinText text-lg leading-[1.3] text-ink md:text-xl">
              {team.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
