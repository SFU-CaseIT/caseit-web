"use client";

import { useId, useState } from "react";
import PageLink from "@/components/ui/PageLink";
import { Text } from "@/components/ui/typography";

export type ScheduleEvent = {
  title: string;
  dressCode?: string;
  /** Shown only when the day card is expanded ("See full"). */
  description?: string;
};

export type ScheduleDay = {
  day: string;
  events: ScheduleEvent[];
};

export function ScheduleCard({ day }: { day: ScheduleDay }) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();

  return (
    <article className="flex h-full w-full flex-col">
      <header className="flex h-[2.625rem] items-center justify-between bg-[#be3b35] px-4 pb-[0.6875rem] pt-2 text-white">
        <h3 className="font-din text-lg font-medium leading-none">{day.day}</h3>
      </header>
      <div
        className="flex flex-1 flex-col gap-5 bg-[#f3f0f0] px-4 py-4 text-black"
        id={bodyId}
      >
        {day.events.map((event) => (
          <div className="flex flex-col gap-1" key={event.title}>
            <p className="font-din text-lg font-medium leading-none">{event.title}</p>
            {event.dressCode && <p className="font-dinText text-[0.9375rem] leading-none">{event.dressCode}</p>}
            {open && event.description && (
              <Text className="leading-[1.3] text-[#111111]">{event.description}</Text>
            )}
          </div>
        ))}
        <PageLink aria-controls={bodyId} aria-expanded={open} className="w-fit" onClick={() => setOpen(!open)} size="h6">
          {open ? "Show less" : "See full"}
        </PageLink>
      </div>
    </article>
  );
}

export default function Schedule({ days }: { days: ScheduleDay[] }) {
  return (
    <div className="site-container max-w-[68.25rem]">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {days.map((day, index) => (
          <ScheduleCard day={day} key={`${day.day}-${index}`} />
        ))}
      </div>
    </div>
  );
}
