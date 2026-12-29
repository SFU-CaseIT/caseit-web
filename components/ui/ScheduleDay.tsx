import clsx from "clsx";
import { textStyles } from "./typography";

/*
 * Figma: components / "Schedule" (541:684)
 * Red day header (#be3b35, DIN Cond Medium 18 white), pink body (#f3f0f0) listing each event's
 * title (Desktop/h6 18), dress code and description. Static 2:3 card; a day with more copy
 * than fits scrolls inside it. --card is sized against the nearest inline-size container.
 */

export type ScheduleEvent = {
  title: string;
  dressCode?: string;
  description?: string;
};

type ScheduleDayProps = {
  day: string;
  events: ScheduleEvent[];
  className?: string;
};

export default function ScheduleDay({ day, events, className }: ScheduleDayProps) {
  return (
    <article
      className={clsx(
        "flex aspect-[2/3] w-(--card) shrink-0 flex-col [--card:clamp(14rem,60cqw,18rem)]",
        className,
      )}
    >
      <header className="flex h-[2.625rem] shrink-0 items-center bg-[#be3b35] px-4 pb-[0.6875rem] pt-2">
        <h3 className={clsx(textStyles.h6, "whitespace-nowrap text-white")}>{day}</h3>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto bg-[#f3f0f0] p-4">
        {events.map((event) => (
          <div className="flex flex-col gap-1" key={event.title}>
            <p className={clsx(textStyles.h6, "text-black")}>{event.title}</p>
            {event.dressCode && <p className="font-dinText text-[0.9375rem] leading-normal text-black">{event.dressCode}</p>}
            {event.description && <p className="font-dinText text-base leading-[1.4] text-[#111111]">{event.description}</p>}
          </div>
        ))}
      </div>
    </article>
  );
}
