"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type StickyGradientBackgroundProps = {
  children: ReactNode;
  /** Any CSS background-image. Defaults to the brand gradient (PIVOT overrides the variable to blue). */
  gradient?: string;
  /** ScrollTrigger start/end for the colour scrub, relative to this wrapper. */
  start?: string;
  end?: string;
  /** Classes for the content box (e.g. the page's top padding, so the gradient starts at the page top). */
  className?: string;
  /** Keep a longer dark gradient behind white hero text when motion is reduced. */
  extendedStaticGradient?: boolean;
};

/**
 * The homepage's pinned gradient (see ScrollGradient), without the hero scenes:
 * the gradient stays fixed to the viewport while its colours scrub with scroll,
 * for this wrapper's full height, then fades to white over the last 50svh and
 * releases. Children stay in normal flow on top of it.
 * With prefers-reduced-motion the gradient is static, stretched over the wrapper.
 */
export default function StickyGradientBackground({
  children,
  gradient = "var(--caseit-gradient)",
  start = "top top",
  // Tuned for the shorter PinnedHero scene so the colour scrub still spans most
  // of the hero scroll before the content arrives.
  end = "bottom center",
  className = "",
  extendedStaticGradient = false,
}: StickyGradientBackgroundProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const background = backgroundRef.current;
    if (!wrapper || !background) return;

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        background,
        { backgroundPositionY: "0%" },
        {
          backgroundPositionY: "100%",
          ease: "none",
          scrollTrigger: { trigger: wrapper, start, end, scrub: true },
        },
      );
    });

    // Page content above (fonts, images) can shift the trigger after mount.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(wrapper);

    return () => {
      window.removeEventListener("load", refresh);
      resizeObserver.disconnect();
      media.revert();
    };
  }, [start, end]);

  return (
    <div ref={wrapperRef} className="relative" data-sticky-gradient>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-clip"
        style={{
          maskImage:
            "linear-gradient(to bottom, black calc(100% - 50svh), transparent 100%)",
        }}
      >
        <div
          ref={backgroundRef}
          className={`sticky top-0 h-svh bg-[length:100%_300%] bg-[position:50%_0%] motion-reduce:static motion-reduce:h-full ${
            extendedStaticGradient ? "motion-reduce:bg-[length:100%_300%]" : "motion-reduce:bg-[length:100%_100%]"
          }`}
          style={{ backgroundImage: gradient }}
        />
      </div>
      <div className={`relative ${className}`}>{children}</div>
    </div>
  );
}
