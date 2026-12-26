"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { Text } from "@/components/ui/typography";

/**
 * Timeline from Figma "about-revised" (223:8805). Cards alternate above and
 * below a black rule; each dot sits under its card's centre. On narrow screens
 * the track scrolls sideways.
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
  {
    year: 2014,
    x: 1190,
    position: "above",
    description:
      "CaseIT challenges competitors to think on their feet with the first year of our signature Wildcard Round.",
  },
  {
    year: 2016,
    x: 1404,
    position: "below",
    description:
      "Embracing technology, CaseIT launches the Competition Portal, allowing competitors to engage with the competition like never before.",
  },
  {
    year: 2018,
    x: 1618,
    position: "above",
    description:
      "To celebrate its 15 Years of CaseIT, a new multi-case structure was introduced to further challenge our international competitors.",
  },
  {
    year: 2020,
    x: 1832,
    position: "below",
    description:
      "CaseIT furthers the competition experience by introducing Coaches Hockey Night and a competitor networking event, ExchangeIT.",
  },
  {
    year: 2023,
    x: 2046,
    position: "above",
    description: "CaseIT celebrates its 20th Year anniversary.",
  },
  {
    year: 2024,
    x: 2260,
    position: "below",
    description:
      "CaseIT further expands its connections featuring schools from Asia, North America, South America, Australia, and Europe.",
  },
  {
    year: 2025,
    x: 2474,
    position: "above",
    description: "CaseIT celebrates its 23rd Year Anniversary.",
  },
] as const;

const CARD_WIDTH = 244;
const TRACK_WIDTH = milestones[milestones.length - 1].x + CARD_WIDTH;

export default function AboutTimeline() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; scrollLeft: number } | null>(null);
  const viewportId = useId();
  const [scrollState, setScrollState] = useState({ left: false, right: true });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      setScrollState({ left: viewport.scrollLeft > 1, right: maxScroll - viewport.scrollLeft > 1 });
    };
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    viewport.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", update);
    };
  }, []);

  const scroll = (direction: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollBy({
      left: direction * viewport.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, scrollLeft: event.currentTarget.scrollLeft };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) < 4 && !dragging) return;
    setDragging(true);
    event.preventDefault();
    event.currentTarget.scrollLeft = drag.scrollLeft - distance;
  };

  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };

  return (
    <div className="mt-12">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <p className="font-dinText text-base">
          {scrollState.left || scrollState.right
            ? "Drag, scroll horizontally, or use the arrows to explore all milestones (2004–2025)"
            : "All timeline milestones shown"}
        </p>
        {(scrollState.left || scrollState.right) && <div className="flex gap-2">
          <button
            aria-controls={viewportId}
            aria-label="Scroll timeline left"
            className="size-11 rounded-full border border-black text-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!scrollState.left}
            onClick={() => scroll(-1)}
            type="button"
          >←</button>
          <button
            aria-controls={viewportId}
            aria-label="Scroll timeline right"
            className="size-11 rounded-full border border-black text-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!scrollState.right}
            onClick={() => scroll(1)}
            type="button"
          >→</button>
        </div>}
      </div>
      <div className="relative">
        {scrollState.left && (
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-[10%] bg-gradient-to-r from-white to-transparent" />
        )}
        {scrollState.right && (
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-[10%] bg-gradient-to-l from-white to-transparent" />
        )}
        <div
          aria-label={`CaseIT timeline from ${milestones[0].year} to ${milestones[milestones.length - 1].year}`}
          className={`w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${dragging ? "cursor-grabbing select-none" : "cursor-grab"}`}
          id={viewportId}
          onKeyDown={(event) => {
            if (event.key !== "Home" && event.key !== "End") return;
            event.preventDefault();
            event.currentTarget.scrollTo({
              left: event.key === "Home" ? 0 : event.currentTarget.scrollWidth,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            });
          }}
          onLostPointerCapture={endDrag}
          onPointerCancel={endDrag}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          ref={viewportRef}
          role="region"
          tabIndex={0}
        >
        <ol
          className="grid grid-rows-[auto_3px_auto] gap-y-[1.875rem]"
          style={{ width: `${TRACK_WIDTH / 16}rem` }}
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
                  style={{ marginLeft: `${milestone.x / 16}rem` }}
                >
                  <h3 className="font-din text-2xl font-medium leading-none">
                    {milestone.year}
                  </h3>
                  <Text className="leading-[1.27]">{milestone.description}</Text>
                </article>
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-2 size-3.5 -translate-x-1/2 self-center justify-self-start rounded-full bg-[#ABABAB]"
                  style={{ marginLeft: `${(milestone.x + CARD_WIDTH / 2) / 16}rem` }}
                />
              </li>
            );
          })}
        </ol>
        </div>
      </div>
    </div>
  );
}
