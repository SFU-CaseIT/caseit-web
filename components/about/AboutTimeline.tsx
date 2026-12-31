import DragScroller from "@/components/ui/DragScroller";
import { headingGap } from "@/components/ui/spacing";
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
  return (
    <DragScroller
      className={headingGap}
      label={`CaseIT timeline from ${milestones[0].year} to ${milestones[milestones.length - 1].year}`}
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
                className={`col-start-1 flex w-[15.25rem] justify-self-start flex-col gap-1 rounded-lg bg-grey-400 p-6 text-white ${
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
    </DragScroller>
  );
}
