"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Text } from "@/components/ui/typography";

/**
 * Timeline from Figma "about-revised" (223:8805). Cards alternate above and
 * below a black rule; each dot sits under its card's centre. Card x offsets
 * come from the Figma frame (relative to the first card at x=91). On narrow
 * screens the track scrolls sideways.
 */
const milestones = [
  {
    year: 2004,
    x: 0,
    position: "above",
    description:
      "Beginning of CaseIt as an undergraduate MIS-oriented business case competition exclusively for Simon Fraser University Students.",
  },
  {
    year: 2005,
    x: 141,
    position: "below",
    description:
      "CaseIT expanded outside of British Columbia, welcoming top universities across Western Canada.",
  },
  {
    year: 2006,
    x: 358,
    position: "above",
    description: "CaseIT makes its national debut by hosting teams across Canada.",
  },
  {
    year: 2007,
    x: 549,
    position: "below",
    description:
      "CaseIT officially becomes an international competition with inclusion of schools from the United States and Denmark",
  },
  {
    year: 2008,
    x: 756,
    position: "above",
    description:
      "CaseIT expands its reach, hosting competitors from North America, Europe, Africa, and Asia",
  },
  {
    year: 2013,
    x: 976,
    position: "below",
    description: "CaseIT celebrates its 10th year",
  },
] as const;

const CARD_WIDTH = 244; // px, Figma
const TRACK_WIDTH = 976 + CARD_WIDTH;

export default function AboutTimeline() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const viewportId = useId();
  const [canScroll, setCanScroll] = useState(true);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => setCanScroll(viewport.scrollWidth > viewport.clientWidth);
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    update();
    return () => observer.disconnect();
  }, []);

  const scroll = (direction: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollBy({
      left: direction * viewport.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <div className="mt-12">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <p className="font-dinText text-base">
          {canScroll ? "Scroll to explore the timeline" : "All timeline milestones shown"}
        </p>
        {canScroll && <div className="flex gap-2">
          <button
            aria-controls={viewportId}
            aria-label="Scroll timeline left"
            className="size-11 rounded-full border border-black text-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => scroll(-1)}
            type="button"
          >←</button>
          <button
            aria-controls={viewportId}
            aria-label="Scroll timeline right"
            className="size-11 rounded-full border border-black text-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => scroll(1)}
            type="button"
          >→</button>
        </div>}
      </div>
      <div
        aria-label="CaseIT timeline from 2004 to 2013"
        className="w-[calc(100vw_-_max(calc((100vw_-_68.25rem)/2),_1.5rem))] overflow-x-auto pb-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        id={viewportId}
        ref={viewportRef}
        role="region"
        tabIndex={0}
      >
        <ol
          className="grid grid-rows-[auto_3px_auto] gap-y-[1.875rem]"
          style={{ width: TRACK_WIDTH }}
        >
          <li aria-hidden="true" className="col-start-1 row-start-2 h-[3px] w-full bg-black" />
          {milestones.map((milestone) => {
            const above = milestone.position === "above";
            return (
              <li className="contents" key={milestone.year}>
                <article
                  className={`col-start-1 flex w-[15.25rem] justify-self-start flex-col gap-1 rounded-lg bg-[#595959] p-6 text-white ${
                    above ? "row-start-1 self-end" : "row-start-3 mt-[0.4375rem] self-start"
                  }`}
                  style={{ marginLeft: milestone.x }}
                >
                  <h3 className="font-din text-2xl font-medium leading-none">
                    {milestone.year}
                  </h3>
                  <Text className="w-[12.25rem] leading-[1.27]">{milestone.description}</Text>
                </article>
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-2 size-3.5 self-center justify-self-start rounded-full bg-[#ABABAB]"
                  style={{ marginLeft: milestone.x + CARD_WIDTH / 2 - 7 }}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
