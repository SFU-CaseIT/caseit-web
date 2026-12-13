"use client";

import { useGlobalCommunity } from "@/components/about/GlobalCommunityContext";

export default function GlobalCommunityFilter() {
  const { filter, setFilter } = useGlobalCommunity();

  return (
    <div
      aria-label="Global community year filter"
      className="relative z-20 mt-8 inline-flex items-center rounded-full bg-white p-1"
      role="group"
    >
      {(["2027", "all"] as const).map((option) => (
        <button
          aria-pressed={filter === option}
          className={`relative z-20 m-0 inline-flex h-[2.125rem] items-center justify-center rounded-full px-5 font-din text-xl font-medium leading-none transition-colors duration-200 ease-[cubic-bezier(0,0,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-redDark ${
            filter === option
              ? "bg-redDark text-white"
              : "text-black hover:bg-black/5"
          }`}
          key={option}
          onClick={() => setFilter(option)}
          type="button"
        >
          {option === "2027" ? "2027" : "All"}
        </button>
      ))}
    </div>
  );
}
