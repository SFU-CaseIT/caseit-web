"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

const places = [
  {
    name: "Granville Island",
    description: "Explore the public market, shops, and waterfront.",
    image: "/imgs/discoverit/Tour1.webp",
    query: "Granville Island Vancouver BC",
  },
  {
    name: "Capilano Suspension Bridge Park",
    description: "Discover forest trails and a suspension bridge on the North Shore.",
    image: "/imgs/discoverit/Tour2.webp",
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
  const [selected, setSelected] = useState<number | null>(null);
  const selectedPlace = selected === null ? null : places[selected];
  const mapSrc = selectedPlace
    ? `https://maps.google.com/maps?q=${encodeURIComponent(selectedPlace.query)}&output=embed`
    : MAP_EMBED;

  return (
    <section
      aria-labelledby="field-guide-title"
      className="site-container grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,33.6875rem)_minmax(0,42.375rem)] lg:justify-center lg:gap-[clamp(2.5rem,5vw,6rem)]"
      data-header-theme="light"
    >
      <div className="min-w-0">
        <SectionHeading className="text-ink" id="field-guide-title" variant="h1">
          Vancouver Field Guide
        </SectionHeading>
        <p className="mt-4 font-din text-2xl font-medium leading-none text-ink">
           Everything you need to explore the city.
        </p>
        <ul
          className="mt-7 flex max-h-[28.125rem] flex-col gap-4 overflow-y-auto pr-2"
          aria-label="Places"
        >
          {places.map((place, index) => {
            const active = selected === index;
            return (
              <li key={place.name}>
                <button
                  aria-pressed={active}
                  className={`flex min-h-11 w-full items-start gap-4 rounded border px-3 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-redDark ${
                    active ? "border-redDark bg-pink-100" : "border-grey-100 bg-white hover:border-redDark"
                  }`}
                  onClick={() => setSelected(active ? null : index)}
                  type="button"
                >
                  <span className="relative block aspect-[86/81] w-[5.375rem] shrink-0 overflow-hidden rounded bg-pink-100">
                    {place.image ? (
                      <Image alt="" className="object-cover" fill sizes="86px" src={place.image} />
                    ) : (
                      <span aria-hidden="true" className="flex h-full items-center justify-center font-din text-3xl text-redDark">●</span>
                    )}
                  </span>
                  <span className="flex min-w-0 flex-col gap-2">
                    <span className="font-din text-2xl font-medium leading-none text-ink">{place.name}</span>
                    <span className="font-dinText text-base leading-[1.3] text-ink">{place.description}</span>
                    <span className="font-dinText text-sm underline underline-offset-2">View on map</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="min-w-0">
        <div className="relative h-[24rem] overflow-hidden rounded-lg border border-grey-100 bg-pink-100 sm:h-[32rem] lg:h-[40.5625rem]">
          <iframe
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            src={mapSrc}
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
