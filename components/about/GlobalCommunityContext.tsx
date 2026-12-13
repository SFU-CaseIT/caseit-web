"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type GlobalCommunityFilterValue = "2027" | "all";

type GlobalCommunityState = {
  filter: GlobalCommunityFilterValue;
  setFilter: (filter: GlobalCommunityFilterValue) => void;
};

const GlobalCommunityContext = createContext<GlobalCommunityState | null>(null);

/** Shares the 2027 / All toggle between GlobalCommunityFilter and CaseitGlobe. */
export function GlobalCommunityProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<GlobalCommunityFilterValue>("2027");
  return (
    <GlobalCommunityContext.Provider value={{ filter, setFilter }}>
      {children}
    </GlobalCommunityContext.Provider>
  );
}

export function useGlobalCommunity(): GlobalCommunityState {
  const ctx = useContext(GlobalCommunityContext);
  if (!ctx) throw new Error("useGlobalCommunity must be used inside GlobalCommunityProvider");
  return ctx;
}
