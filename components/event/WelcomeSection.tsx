"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const EASE_OUT = [0, 0, 0.2, 1] as const;

type Slide = { src: string; alt: string };

/**
 * Team Hosts photos. Figma's "OC image" (505:3654) has a next arrow that
 * swaps to another variant; add more photos here and the arrow cycles them.
 */
const teamHostSlides: Slide[] = [
  { src: "/images/event/team-hosts.jpg", alt: "The CaseIT 2027 team hosts" },
];

function TeamHostsCarousel() {
  const [index, setIndex] = useState(0);
  const slide = teamHostSlides[index];
  const hasMore = teamHostSlides.length > 1;

  return (
    <div className="relative aspect-[515/243] w-full overflow-hidden bg-[#d9d9d9] md:w-[44.7%] md:shrink-0">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={slide.src}
          animate={{ opacity: 1 }}
          className="absolute inset-0"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        >
          <Image
            alt={slide.alt}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 515px, 100vw"
            src={slide.src}
          />
        </motion.div>
      </AnimatePresence>
      {hasMore && (
        <button
          aria-label="Next photo"
          className="absolute right-3 top-1/2 size-5 -translate-y-1/2 transition-transform duration-200 ease-[cubic-bezier(0,0,0.2,1)] hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => setIndex((i) => (i + 1) % teamHostSlides.length)}
          type="button"
        >
          <Image alt="" height={20} src="/images/event/carousel-next.svg" width={20} />
        </button>
      )}
    </div>
  );
}

/** Figma "Frame 124" (505:3991) on the grey band "Rectangle 139" (296:1383). */
export default function WelcomeSection() {
  return (
    <section
      aria-label="Welcome messages"
      className="bg-[#f3f0f0] py-12 text-[#111111] md:pb-32 md:pt-[5.5rem]"
      data-header-theme="light"
    >
      <div className="site-container flex flex-col gap-8 md:gap-12">
        <article className="flex flex-col gap-8 bg-white p-6 sm:p-10 md:flex-row md:items-start md:gap-16 md:p-14">
          <Image
            alt="Ananya Singh, CaseIT 2027 chair"
            className="size-[8rem] shrink-0 rounded-full object-cover md:size-[12.25rem]"
            height={196}
            src="/images/event/chair.png"
            width={196}
          />
          <div className="max-w-[40rem]">
            <h2 className="font-din text-[2rem] font-medium leading-none md:text-[2.5rem]">
              Welcome from the chair
            </h2>
            <p className="mt-3 font-dinText text-lg leading-[1.3] md:text-xl">
              &quot;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              felis libero, malesuada sed imperdiet et, vulputate in metus. Etiam
              eu nunc euismod, fermentum turpis ege&rdquo;
            </p>
            <p className="mt-6 font-din text-lg font-medium leading-none">Ananya Singh</p>
          </div>
        </article>

        <article className="flex flex-col gap-8 bg-white p-6 sm:p-10 md:flex-row md:items-start md:gap-[2.4375rem] md:p-14">
          <TeamHostsCarousel />
          <div className="max-w-[30.3125rem]">
            <h2 className="font-din text-[2rem] font-medium leading-none text-black md:text-[2.5rem]">
              Welcome from Team Hosts
            </h2>
            <p className="mt-3 font-dinText text-lg leading-[1.3] md:text-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
              mollis augue sed egestas malesuada. Pellentesque imperdiet finibus
              nisl bibendum venenatis. Nullam vitae iaculis elit. Nulla ut quam
              libero.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
