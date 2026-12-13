"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import PageLink from "./PageLink";
import { textStyles } from "./typography";

/*
 * Figma: components / "Schedule" (541:684)  Property 1=Default | Variant2
 * Default (205 wide): red day header (#be3b35, 42px, DIN Cond Medium 18 white), pink body
 *   (#f3f0f0, fixed 205px, padding 16/16/72) listing each event's title (Desktop/h6 18) and
 *   dress code (Mobile/body/md 15 — see audit), then a "See full →" Page link (18px).
 * Variant2 (465 wide): same header plus a 17px close ✕ on the right; each event also shows its
 *   description (Desktop/body/xs 14). Prototype: "See full" ON_CLICK → Variant2.
 * The Figma prototype has no "close" interaction; here ✕ returns to the Default state.
 */

export type ScheduleEvent = {
  title: string;
  dressCode?: string;
  description?: string;
};

type ScheduleDayProps = {
  day: string;
  events: ScheduleEvent[];
  /** Start expanded (Variant2). */
  defaultExpanded?: boolean;
  className?: string;
};

export default function ScheduleDay({ day, events, defaultExpanded = false, className }: ScheduleDayProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article
      className={clsx(
        "flex shrink-0 flex-col transition-[width] duration-300 ease-[cubic-bezier(0,0,0.2,1)] motion-reduce:transition-none",
        expanded ? "w-[min(465px,100%)]" : "w-[205px]",
        className,
      )}
    >
      <header className="flex h-[42px] items-center justify-between bg-[#be3b35] px-4 pb-[11px] pt-2">
        <h3 className={clsx(textStyles.h6, "whitespace-nowrap text-white")}>{day}</h3>
        {expanded && (
          <button
            aria-label={`Close ${day} schedule`}
            className="grid size-[17px] place-items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            onClick={() => setExpanded(false)}
            type="button"
          >
            <Image alt="" aria-hidden="true" height={17} src="/imgs/ui/close-x-white.svg" width={17} />
          </button>
        )}
      </header>
      <div className={clsx("flex flex-col gap-5 bg-[#f3f0f0] px-4 pt-4", expanded ? "pb-[72px]" : "h-[205px] overflow-hidden pb-4")}>
        {events.map((event) => (
          <div className="flex flex-col gap-1" key={event.title}>
            <p className={clsx(textStyles.h6, "text-black")}>{event.title}</p>
            {event.dressCode && <p className="font-dinText text-[15px] leading-normal text-black">{event.dressCode}</p>}
            {expanded && event.description && <p className={clsx(textStyles["body-md"], "text-[#111111]")}>{event.description}</p>}
          </div>
        ))}
        {!expanded && (
          <PageLink onClick={() => setExpanded(true)} size="h6">
            See full
          </PageLink>
        )}
      </div>
    </article>
  );
}
