"use client";

import { useGlobalCommunity } from "@/components/about/GlobalCommunityContext";
import { INSTITUTIONS_2027 } from "@/components/about/globeInstitutions";

export default function GlobalCommunityFilter() {
  const { filter, setFilter } = useGlobalCommunity();

  return (
    <div>
      <div
        aria-label="Global community year filter"
        className="relative z-20 mt-8 inline-flex items-center rounded-full bg-white p-1"
        role="group"
      >
        {(["2027", "all"] as const).map((option) => (
          <button
            aria-pressed={filter === option}
            disabled={option === "2027" && INSTITUTIONS_2027.length === 0}
            className={`relative z-20 m-0 inline-flex h-[2.125rem] items-center justify-center rounded-full px-5 font-din text-xl font-medium leading-none transition-colors duration-200 ease-[cubic-bezier(0,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-redDark ${
              filter === option
                ? "bg-redDark text-white"
                : "text-black hover:bg-black/5 disabled:cursor-not-allowed disabled:text-black/50"
            }`}
            key={option}
            onClick={() => setFilter(option)}
            type="button"
          >
            {option === "2027" ? "2027" : "All"}
          </button>
        ))}
      </div>
      {INSTITUTIONS_2027.length === 0 && (
        <p className="mt-2 font-dinText text-sm text-white">2027 schools coming soon.</p>
      )}
    </div>
  );
}
