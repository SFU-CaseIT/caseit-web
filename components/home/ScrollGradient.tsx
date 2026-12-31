"use client";

import {
  createContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** The transition scene element, used as the scroll trigger for scrubbed text reveals. */
export const ScrollGradientSceneContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

type ScrollGradientProps = {
  hero: ReactNode;
  heroDecoration?: ReactNode;
  transition: ReactNode;
  content: ReactNode;
  className?: string;
};

export default function ScrollGradient({
  hero,
  heroDecoration,
  transition,
  content,
  className = "",
}: ScrollGradientProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const transitionSceneRef = useRef<HTMLDivElement>(null);
  const [messageActive, setMessageActive] = useState(false);
  const [heroHidden, setHeroHidden] = useState(false);

  useEffect(() => {
    const headline = heroRef.current;
    if (!heroHidden || !headline) {
      setMessageActive(false);
      return;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Number.parseFloat(window.getComputedStyle(headline).opacity) === 0
    ) {
      setMessageActive(true);
      return;
    }

    const revealMessage = (event: TransitionEvent) => {
      if (event.target === headline && event.propertyName === "opacity") {
        setMessageActive(true);
      }
    };
    headline.addEventListener("transitionend", revealMessage);
    const fallback = window.setTimeout(() => {
      if (Number.parseFloat(window.getComputedStyle(headline).opacity) === 0) {
        setMessageActive(true);
      }
    }, 700);
    return () => {
      headline.removeEventListener("transitionend", revealMessage);
      window.clearTimeout(fallback);
    };
  }, [heroHidden]);

  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    const headline = heroRef.current;
    if (!section || !background || !headline) return;

    gsap.registerPlugin(ScrollTrigger);

    let heroSceneHidden = false;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          // Finish the colour scrub earlier in the scroll so each scroll moves
          // further down the gradient (was "bottom bottom").
          end: "75% bottom",
          scrub: true,
          onUpdate: (self) => {
            const swapped = self.progress >= 0.1;
            if (swapped !== heroSceneHidden) {
              heroSceneHidden = swapped;
              if (!swapped) setMessageActive(false);
              setHeroHidden(swapped);
            }
          },
        },
      });

      timeline.to(
        background,
        { backgroundPositionY: "100%", duration: 1, ease: "none" },
        0,
      );
    }, section);

    return () => {
      context.revert();
    };
  }, []);

  return (
      <div className={`relative ${className}`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-clip"
          style={{
            maskImage: "linear-gradient(to bottom, black calc(100% - 50svh), transparent 100%)",
          }}
        >
          <div
            ref={sectionRef}
            data-landing-gradient
            className="absolute inset-x-0 top-0 h-[400vh]"
          >
            <div
              ref={backgroundRef}
              className="sticky top-0 h-svh bg-[length:100%_300%] bg-[position:50%_0%]"
              style={{ backgroundImage: "var(--caseit-gradient)" }}
            />
          </div>
        </div>

        {heroDecoration}

        {/* The hero occupies the first 105vh; the transition releases at its end. */}
        <div className="relative h-[105vh]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[155vh]">
            <div className="sticky top-[50svh] -translate-y-1/2 text-center text-white">
              <div
                ref={heroRef}
                className={`w-full px-6 transition-opacity duration-[600ms] ease-[cubic-bezier(0,0,0.2,1)] motion-reduce:duration-0 ${heroHidden ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"}`}
              >
                {hero}
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none relative h-[130vh]" ref={transitionSceneRef}>
          {/* Increase the bottom offset to release the sentence earlier. */}
          <div className="absolute inset-x-0 top-0 bottom-0">
            <div className="sticky top-[50svh] h-0">
              <div
                className={`pointer-events-auto -translate-y-1/2 px-6 text-center text-white ${messageActive ? "visible" : "invisible"}`}
              >
                <ScrollGradientSceneContext.Provider value={transitionSceneRef}>
                  {transition}
                </ScrollGradientSceneContext.Provider>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          {content}
        </div>
      </div>
  );
}
