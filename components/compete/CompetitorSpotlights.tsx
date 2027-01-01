import { Text, textStyles } from "@/components/ui/typography";
import SectionHeading from "@/components/ui/SectionHeading";
import { contentGap, headingGap } from "@/components/ui/spacing";

type Spotlight = {
  quote: string;
  university: string;
  result: string;
};

const spotlights: Spotlight[] = [];

/** Figma "Competitor Spotlights" (441:2182, 505:3950). */
export default function CompetitorSpotlights() {
  const cards: (Spotlight | null)[] = spotlights.length ? spotlights : [null, null, null];

  return (
    <section
      aria-labelledby="competitor-spotlights-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[64.75rem]"
    >
      <SectionHeading center className="text-white" id="competitor-spotlights-title">
        Competitor Spotlights
      </SectionHeading>

      <ul className={`${headingGap} grid ${contentGap} lg:grid-cols-3`}>
        {cards.map((spotlight, index) => (
          <li key={spotlight ? `${spotlight.university}-${spotlight.result}` : index}>
            <figure className="flex h-full flex-col gap-[1.375rem] rounded-lg bg-white p-5 text-ink">
              {/* Grey avatar placeholder, as in Figma. */}
              <span
                aria-hidden="true"
                className="size-14 shrink-0 rounded-full bg-grey-100"
              />
              {spotlight ? (
                <>
                  <Text as="blockquote" className="leading-[1.25]">{spotlight.quote}</Text>
                  <figcaption className="flex flex-col gap-[0.3125rem] font-din font-medium leading-none">
                    <span className={textStyles["body-sm"]}>{spotlight.university}</span>
                    <span className={`${textStyles["body-sm"]} text-ink-soft`}>{spotlight.result}</span>
                  </figcaption>
                </>
              ) : (
                <Text className="leading-[1.25]">Competitor spotlight coming soon.</Text>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
