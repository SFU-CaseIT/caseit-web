import RevealImage from "@/components/media/RevealImage";

type Category = "competition" | "coffee" | "discover";

const categories: Record<Category, { label: string; color: string }> = {
  competition: { label: "Competition Locations", color: "#be3b35" },
  coffee: { label: "Coffee & Quick Eats", color: "#346bda" },
  discover: { label: "DiscoverIT & Attractions", color: "#346bda" },
};

type Place = { name: string; category: Category; image?: string };

/** Placeholder entries, as in Figma (499:3543). */
const places: Place[] = [
  { name: "Location Name", category: "discover" },
  { name: "Location Name", category: "discover" },
  { name: "Location Name", category: "discover" },
  { name: "Location Name", category: "discover" },
];

/** Same Google My Maps embed the DiscoverIT page uses (OverviewMap). */
const MAP_EMBED =
  "https://www.google.com/maps/d/embed?mid=1b6xiebGCg5bnW6dZBfN-u9xAZFV-QNY&ehbc=2E312F&noprof=1";

function CategoryTag({ category }: { category: Category }) {
  const { label, color } = categories[category];
  return (
    <span className="flex items-center gap-3 font-dinText text-sm leading-[1.3] text-[#111111]">
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

/** Figma "Vancouver Field Guide" (438:2117 → 499:3563) with the map 499:941. */
export default function FieldGuide() {
  return (
    <section
      aria-labelledby="field-guide-title"
      className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,42.375rem)] lg:gap-0"
      data-header-theme="light"
    >
      <div className="site-container lg:ml-[max(calc((100vw-var(--layout-wide))/2),var(--layout-gutter))] lg:mr-0 lg:w-auto lg:max-w-[33.6875rem] lg:pr-4">
        <h2 className="font-din text-[2rem] font-medium leading-none text-[#111111] md:text-[2.5rem]" id="field-guide-title">
          Vancouver Field Guide
        </h2>
        <p className="mt-4 font-din text-2xl font-medium leading-none text-[#111111]">
          Everything you need to explore the city.
        </p>
        <ul className="mt-6 flex max-w-[23rem] flex-wrap gap-x-7 gap-y-3" aria-label="Map legend">
          {(Object.keys(categories) as Category[]).map((key) => (
            <li key={key}>
              <CategoryTag category={key} />
            </li>
          ))}
        </ul>

        <ul
          className="mt-7 flex max-h-[28.125rem] flex-col gap-[1.0625rem] overflow-y-auto pr-[4.75rem] [scrollbar-color:#d9d9d9_transparent] [scrollbar-width:thin] max-lg:pr-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d9d9d9] [&::-webkit-scrollbar]:w-1"
          aria-label="Places"
        >
          {places.map((place, index) => (
            <li
              className="flex items-start gap-4 rounded border border-[#d9d9d9] bg-white px-3 py-4"
              key={`${place.name}-${index}`}
            >
              <RevealImage
                alt={place.name}
                aspectRatio="86 / 81"
                className="shrink-0"
                src={place.image}
                width="5.375rem"
              />
              <div className="flex flex-col gap-2.5">
                <h3 className="font-din text-2xl font-medium leading-none text-[#111111]">{place.name}</h3>
                <CategoryTag category={place.category} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative h-[24rem] bg-[#d9d9d9] sm:h-[32rem] lg:h-[40.5625rem]">
        <iframe
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          src={MAP_EMBED}
          title="Map of Vancouver competition locations, coffee spots and attractions"
        />
      </div>
    </section>
  );
}
