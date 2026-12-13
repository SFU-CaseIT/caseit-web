import type { ReactNode } from "react";
import { Text } from "@/components/ui/typography";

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
      className="mx-auto w-[calc(100%-3rem)] max-w-[67.875rem] text-[#111111]"
    >
      <h2
        className="text-center font-din text-[clamp(2.25rem,4.375vw,3.5rem)] font-medium leading-[1.286]"
        id="process-title"
      >
        Process
      </h2>

      <ol className="mt-10 grid gap-6 md:mt-9 lg:grid-cols-3 lg:gap-[4.5rem]">
        {steps.map((step, index) => (
          <li
            className="relative flex flex-col gap-[2.4375rem] rounded-xl border-[1.5px] border-[#111111] bg-white px-5 py-8"
            key={step.title}
          >
            <span
              aria-hidden="true"
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-black font-din text-[1.625rem] font-medium leading-none text-white"
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-[0.9375rem]">
              <h3 className="font-din text-xl font-medium leading-tight">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <Text className="leading-[1.3]">{step.body}</Text>
            </div>

            {index < steps.length - 1 && (
              // Dashed connector across the gap to the next card (desktop only).
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-full top-1/2 hidden h-[2px] w-[4.5rem] -translate-y-1/2 lg:block"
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
