import { Text } from "@/components/ui/typography";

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
      <h2
        className="mx-auto w-fit rounded-lg bg-white px-6 py-3 text-center font-din text-[clamp(2rem,3.4375vw,2.75rem)] font-medium leading-[1.3] text-[#111111]"
        id="competitor-spotlights-title"
      >
        Competitor Spotlights
      </h2>

      <ul className="mt-10 grid gap-5 md:mt-[3.125rem] lg:grid-cols-3">
        {cards.map((spotlight, index) => (
          <li key={spotlight ? `${spotlight.university}-${spotlight.result}` : index}>
            <figure className="flex h-full flex-col gap-[1.375rem] rounded-lg bg-white p-5 text-[#111111]">
              {/* Grey avatar placeholder, as in Figma. */}
              <span
                aria-hidden="true"
                className="size-14 shrink-0 rounded-full bg-[#d9d9d9]"
              />
              {spotlight ? (
                <>
                  <Text as="blockquote" className="leading-[1.25]">{spotlight.quote}</Text>
                  <figcaption className="flex flex-col gap-[0.3125rem] font-din font-medium leading-none">
                    <span className="text-[0.9375rem]">{spotlight.university}</span>
                    <span className="text-[0.8125rem] text-[#333333] md:text-sm">{spotlight.result}</span>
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
