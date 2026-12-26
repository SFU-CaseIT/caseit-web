import ScheduleLink from "@/components/compete/ScheduleLink";
import { Text } from "@/components/ui/typography";

const stages = [
  {
    number: "1",
    title: "The 6-Hour Short Case",
    description:
      "Teams have six hours to diagnose a focused operational problem and pitch a clear, immediate solution.",
  },
  {
    number: "2",
    title: "The 24-Hour Enterprise Case",
    description:
      "In CaseIT’s main challenge, teams spend 24 hours fully offline auditing a company’s enterprise architecture, building an execution roadmap and financial model, and producing a board-ready deck.",
  },
  {
    number: "3",
    title: "Executive Board Defense",
    description:
      "Teams present live to enterprise CIOs, technology consultants, and corporate directors, then answer 15 minutes of direct questions from the panel.",
  },
];

/** Figma "What competing involves" (296:1520 + 440:2140–2158). */
export default function CompetingInvolves() {
  return (
    <section
      aria-labelledby="competing-involves-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[73.3rem] text-[#111111] md:w-[calc(100%-6.625rem)]"
    >
      <div className="rounded-lg bg-[#F3F0F0] px-6 py-8 text-center">
        <h2
          className="font-din text-[clamp(2.25rem,4.375vw,3.5rem)] font-medium leading-[1.286]"
          id="competing-involves-title"
        >
          What competing involves
        </h2>
        <p className="mt-4 font-dinText text-lg leading-snug md:text-xl">
          A full week of case presentations, division draws, and networking events,
          see the <ScheduleLink href="/event#schedule">full schedule</ScheduleLink>{" "}
          for details.
        </p>
      </div>

      <ol className="mt-10 grid gap-5 md:mt-[3.5rem] lg:grid-cols-3">
        {stages.map((stage) => (
          <li
            className="flex flex-col rounded-xl bg-[#F3F0F0] pb-10 pt-[0.95rem] lg:min-h-[22.8rem]"
            key={stage.number}
          >
            <div aria-hidden="true" className="flex items-center">
              <span className="w-14 shrink-0 text-center font-din text-[2.8125rem] font-medium leading-none">
                {stage.number}
              </span>
              <span className="h-1 flex-1 bg-[#111111]" />
            </div>
            <div className="mt-6 px-6 md:mt-[2.9rem] md:pl-[3.875rem] md:pr-6">
              <h3 className="font-din text-[1.625rem] font-medium leading-tight md:text-[1.875rem]">
                <span className="sr-only">Stage {stage.number}: </span>
                {stage.title}
              </h3>
              <Text className="mt-3 leading-[1.3] md:mt-[0.9rem]">{stage.description}</Text>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
