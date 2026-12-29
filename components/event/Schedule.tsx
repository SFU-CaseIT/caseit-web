import DragScroller from "@/components/ui/DragScroller";
import ScheduleDayCard, { type ScheduleEvent } from "@/components/ui/ScheduleDay";

export type ScheduleDay = {
  day: string;
  events: ScheduleEvent[];
};

export default function Schedule({ days }: { days: ScheduleDay[] }) {
  return (
    <div className="site-container max-w-[68.25rem]">
      {/* Card widths are relative to this box. */}
      <div className="[container-type:inline-size]">
        <DragScroller label="Competition week schedule">
          <ul className="flex w-max gap-5">
            {days.map(({ day, events }) => (
              <li key={day}>
                <ScheduleDayCard day={day} events={events} />
              </li>
            ))}
          </ul>
        </DragScroller>
      </div>
    </div>
  );
}
