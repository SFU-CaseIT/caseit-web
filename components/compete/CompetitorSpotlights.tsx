import { Text } from "@/components/ui/typography";

type Spotlight = {
  quote: string;
  university: string;
  result: string;
};

// Placeholder copy straight from Figma (443:2721–2733); swap in real testimonials.
const spotlights: Spotlight[] = Array.from({ length: 3 }, () => ({
  quote:
    "“testimonial quote from a past competitor about their CaseIT experience.”",
  university: "University Name",
  result: "2026 1st Place",
}));

/** Figma "Competitor Spotlights" (441:2182, 505:3950). */
export default function CompetitorSpotlights() {
  return (
    <section
      aria-labelledby="competitor-spotlights-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[64.75rem]"
    >
      <h2
        className="text-center font-din text-[clamp(2rem,3.4375vw,2.75rem)] font-medium leading-[1.3] text-[#111111]"
        id="competitor-spotlights-title"
      >
        Competitor Spotlights
      </h2>

      <ul className="mt-10 grid gap-5 md:mt-[3.125rem] lg:grid-cols-3">
        {spotlights.map((spotlight, index) => (
          <li key={index}>
            <figure className="flex h-full flex-col gap-[1.375rem] rounded-xl bg-[#141414] p-5 text-white">
              {/* Grey avatar placeholder, as in Figma. */}
              <span
                aria-hidden="true"
                className="size-14 shrink-0 rounded-full bg-[#3A3A3A]"
              />
              <Text as="blockquote" className="leading-[1.25]">
                {spotlight.quote}
              </Text>
              <figcaption className="flex flex-col gap-[0.3125rem] font-din font-medium leading-none">
                <span className="text-[0.9375rem]">{spotlight.university}</span>
                <span className="text-[0.8125rem] text-[#FEFEFE] md:text-sm">{spotlight.result}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
