import Image from "next/image";

const places = [
  {
    name: "Granville Island",
    description: "Explore the public market, shops, and waterfront.",
    image: "/imgs/discoverit/Tour1.png",
    query: "Granville Island Vancouver BC",
  },
  {
    name: "Capilano Suspension Bridge Park",
    description: "Discover forest trails and a suspension bridge on the North Shore.",
    image: "/imgs/discoverit/Tour2.png",
    query: "Capilano Suspension Bridge Park North Vancouver BC",
  },
  {
    name: "Stanley Park",
    description: "Walk or cycle along the waterfront seawall.",
    image: null,
    query: "Stanley Park Vancouver BC",
  },
  {
    name: "Canada Place",
    description: "Take in the harbour views from Vancouver's waterfront.",
    image: null,
    query: "Canada Place Vancouver BC",
  },
];

/** Same Google My Maps embed the DiscoverIT page uses (OverviewMap). */
const MAP_EMBED =
  "https://www.google.com/maps/d/embed?mid=1b6xiebGCg5bnW6dZBfN-u9xAZFV-QNY&ehbc=2E312F&noprof=1";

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
          A few places to explore around Greater Vancouver.
        </p>
        <p className="mt-4 font-dinText text-base leading-[1.4] text-[#111111]">
          Select a place to open it in Google Maps. The embedded map is a separate guide.
        </p>
        <ul
          className="mt-7 flex max-h-[28.125rem] flex-col gap-4 overflow-y-auto pr-2"
          aria-label="Places"
        >
          {places.map((place) => (
            <li key={place.name}>
              <a
                className="flex min-h-11 items-start gap-4 rounded border border-[#d9d9d9] bg-white px-3 py-4 hover:border-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-redDark"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`}
                rel="noreferrer"
                target="_blank"
              >
                <span className="relative block aspect-[86/81] w-[5.375rem] shrink-0 overflow-hidden rounded bg-[#f3f0f0]">
                  {place.image ? (
                    <Image alt="" className="object-cover" fill sizes="86px" src={place.image} />
                  ) : (
                    <span aria-hidden="true" className="flex h-full items-center justify-center font-din text-3xl text-redDark">●</span>
                  )}
                </span>
                <span className="flex flex-col gap-2">
                  <span className="font-din text-2xl font-medium leading-none text-[#111111]">{place.name}</span>
                  <span className="font-dinText text-base leading-[1.3] text-[#111111]">{place.description}</span>
                  <span className="font-dinText text-sm underline underline-offset-2">Open in Google Maps</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-6 lg:mx-0">
        <div className="relative h-[24rem] overflow-hidden rounded-lg border border-[#d9d9d9] bg-[#f3f0f0] sm:h-[32rem] lg:h-[40.5625rem]">
          <iframe
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            src={MAP_EMBED}
            title="CaseIT Vancouver guide map"
          />
        </div>
        <a className="mt-3 inline-block min-h-11 py-2 font-dinText text-base underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" href={MAP_EMBED} rel="noreferrer" target="_blank">
          Open the guide map in Google Maps
        </a>
      </div>
    </section>
  );
}
