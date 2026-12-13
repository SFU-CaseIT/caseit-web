"use client";

import { useId, useState } from "react";
import PageLink from "@/components/ui/PageLink";
import { Text } from "@/components/ui/typography";

export type ScheduleEvent = {
  title: string;
  dressCode: string;
  /** Shown only when the day card is expanded ("See full"). */
  description?: string;
};

export type ScheduleDay = {
  day: string;
  events: ScheduleEvent[];
};

const EASE = "ease-[cubic-bezier(0,0,0.2,1)]";

function CloseIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 14 14" width="14">
      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * One day of the schedule. Figma component "Schedule" (541:684): "Default"
 * is a 205px summary card with a "See full" link; "Variant2" is the 465px
 * expanded card with event descriptions and a close (X) button.
 */
export function ScheduleCard({ day }: { day: ScheduleDay }) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();

  return (
    <article
      className={`flex shrink-0 snap-start flex-col transition-[width] duration-300 ${EASE} ${
        open ? "w-[min(29.0625rem,calc(100vw-3rem))]" : "w-[12.8125rem]"
      }`}
    >
      <header className="flex h-[2.625rem] items-center justify-between bg-[#be3b35] px-4 pb-[0.6875rem] pt-2 text-white">
        <h3 className="font-din text-lg font-medium leading-none">{day.day}</h3>
        {open && (
          <button
            aria-controls={bodyId}
            aria-label={`Close ${day.day} details`}
            className="-mr-1 p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            onClick={() => setOpen(false)}
            type="button"
          >
            <CloseIcon />
          </button>
        )}
      </header>
      <div
        className={`flex flex-col gap-5 bg-[#f3f0f0] px-4 pt-4 text-black ${open ? "min-h-[12.8125rem] pb-[4.5rem]" : "h-[12.8125rem]"}`}
        id={bodyId}
      >
        {day.events.map((event) => (
          <div className="flex flex-col gap-1" key={event.title}>
            <p className="font-din text-lg font-medium leading-none">{event.title}</p>
            <p className="font-dinText text-[0.9375rem] leading-none">{event.dressCode}</p>
            {open && event.description && (
              <Text className="leading-[1.3] text-[#111111]">{event.description}</Text>
            )}
          </div>
        ))}
        {!open && (
          <PageLink aria-controls={bodyId} aria-expanded={open} className="w-fit" onClick={() => setOpen(true)} size="h6">
            See full
          </PageLink>
        )}
      </div>
    </article>
  );
}

/** Horizontal, scrollable row of day cards that bleeds off the right edge. */
export default function Schedule({ days }: { days: ScheduleDay[] }) {
  return (
    <div className="timeline-viewport ml-auto overflow-x-auto">
      <div className="timeline-track flex w-max items-start gap-5 pb-4">
        {days.map((day, index) => (
          <ScheduleCard day={day} key={`${day.day}-${index}`} />
        ))}
      </div>
    </div>
  );
}
