"use client";

import { useState } from "react";

type Filter = "2027" | "all";

export default function GlobalCommunityFilter() {
  const [filter, setFilter] = useState<Filter>("2027");

  return (
    <div
      aria-label="Global community year filter"
      className="relative z-20 mt-6 inline-flex items-center gap-1 rounded-full bg-white p-1.5"
      role="group"
    >
      {(["2027", "all"] as const).map((option) => (
        <button
          aria-pressed={filter === option}
          className={`page-hero-description relative z-20 m-0 inline-flex min-w-24 items-center justify-center rounded-full px-5 py-2.5 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-redDark ${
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
