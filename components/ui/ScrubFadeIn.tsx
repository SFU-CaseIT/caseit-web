"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

type ScrubFadeInProps = {
  children: ReactNode;
  className?: string;
  /** ScrollTrigger start marker, relative to the element. */
  start?: string;
  /** ScrollTrigger end marker, relative to the element. */
  end?: string;
};

/**
 * Scroll-linked counterpart of FadeIn. The fade/slide-in is scrubbed by the
 * scroll position instead of playing once on intersection, so a fast scroll
 * can never outrun the animation. Reduced-motion users see the final state.
 */
export default function ScrubFadeIn({
  children,
  className = "",
  start = "top 85%",
  end = "top 45%",
}: ScrubFadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        element,
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: element, start, end, scrub: 0.5 },
        },
      );
    });

    return () => media.revert();
  }, [start, end]);

  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
