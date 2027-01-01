"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, type ReactNode } from "react";
import StickyGradientBackground from "./StickyGradientBackground";

/** Share of the pinned scroll after which the hero fades out, before the colours turn pale. */
const FADE_AT = 0.65;

/**
 * Opening scene for the subpages: the hero holds still while the gradient changes
 * colour behind it, then fades out before the page content arrives.
 * Heroes taller than the viewport scroll normally; reduced-motion users get a short, static scene.
 */
export default function PinnedHero({
  children,
  sceneHeightClass = "min-h-[150vh]",
}: {
  children: ReactNode;
  /** Override the scene's scroll length. */
  sceneHeightClass?: string;
}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(true);
  const [faded, setFaded] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    const hero = heroRef.current;
    if (!scene || !hero) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const heroFits = hero.offsetHeight <= window.innerHeight + 1;
      const distance = scene.offsetHeight - window.innerHeight;
      setFits(heroFits);
      setFaded(
        heroFits && !motion.matches && distance > 0 &&
          -scene.getBoundingClientRect().top / distance > FADE_AT,
      );
    };

    const observer = new ResizeObserver(update);
    observer.observe(hero);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <StickyGradientBackground extendedStaticGradient>
      <div
        className={`${sceneHeightClass} motion-reduce:min-h-0 motion-reduce:pb-[50svh]`}
        ref={sceneRef}
      >
        <div className={clsx("z-10", fits ? "sticky top-0 motion-reduce:relative" : "relative")}>
          <div
            className={clsx(
              "flex min-h-svh flex-col justify-center transition-[opacity,visibility] duration-[600ms] ease-[cubic-bezier(0,0,0.2,1)]",
              faded && "invisible opacity-0",
            )}
            ref={heroRef}
          >
            {children}
          </div>
        </div>
      </div>
    </StickyGradientBackground>
  );
}
