import type { ReactNode } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { contentGap, headingGap } from "@/components/ui/spacing";

const steps: { title: string; body: ReactNode }[] = [
  {
    title: "Invitation & Application:",
    body: (
      <>
        Each year, invitations go out to past participating universities. Schools
        that haven’t been invited yet can reach out to us at{" "}
        <a className="underline" href="mailto:caseit@sfu.ca">
          caseit@sfu.ca
        </a>
        .
      </>
    ),
  },
  {
    title: "Team Selection",
    body: "Each university selects four top undergraduate students to represent it, accompanied by a faculty advisor.",
  },
  {
    title: "Registration & Arrival",
    body: "Confirmed teams complete registration and receive travel information from our organizing committee, then arrive in Vancouver for a week of competition, industry networking, and city tours.",
  },
];

/** Figma "Process" (441:2159, 505:4279, dashed connectors 441:2180–2181). */
export default function ProcessSteps() {
  return (
    <section
      aria-labelledby="process-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[67.875rem] text-ink"
    >
      <SectionHeading center id="process-title">
        Process
      </SectionHeading>

      <ol className={`${headingGap} grid ${contentGap} lg:grid-cols-3 lg:gap-12`}>
        {steps.map((step, index) => (
          // Square card; its type and spacing scale with its own width (cqw).
          <li
            className="relative mx-auto aspect-square w-full max-w-[22rem] rounded-xl border-[1.5px] border-ink bg-white [container-type:inline-size] lg:max-w-none"
            key={step.title}
          >
            <div className="flex h-full flex-col justify-center gap-[5cqw] p-[7cqw]">
              <span
                aria-hidden="true"
                className="flex size-[min(14cqw,3.5rem)] shrink-0 items-center justify-center rounded-full bg-black font-din text-[min(7cqw,1.625rem)] font-medium leading-none text-white"
              >
                {index + 1}
              </span>
              <div className="flex flex-col gap-[3cqw]">
                <h3 className="font-din text-[clamp(1.25rem,7.5cqw,1.625rem)] font-medium leading-tight">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="font-dinText text-[clamp(0.875rem,4.6cqw,1rem)] leading-[1.3]">{step.body}</p>
              </div>
            </div>

            {index < steps.length - 1 && (
              // Dashed connector across the gap to the next card (desktop only).
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-full top-1/2 hidden h-[2px] w-12 -translate-y-1/2 lg:block"
                height={2}
                src="/svgs/compete/process-dashed-line.svg"
                width={75}
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
