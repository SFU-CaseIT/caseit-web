"use client";

import { usePathname } from "next/navigation";
import WordFadeIn from "@/components/animations/WordFadeIn";

export default function ComingSoon() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <aside
      aria-label="Page content status"
      className="relative z-10 flex min-h-[18rem] items-center justify-center px-6 text-black"
    >
      <p className="max-w-[50ch] text-center font-dinText text-[4rem] leading-[1.3]">
        <WordFadeIn
          inView
          text="More coming soon..."
        />
      </p>
    </aside>
  );
}
