"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragment, useContext, useEffect, useRef } from "react";
import { ScrollGradientSceneContext } from "@/components/home/ScrollGradient";

/**
 * Word-by-word reveal scrubbed by scroll position (not a one-shot CSS
 * transition), so scrolling quickly cannot skip past the animation.
 */
export default function WordFadeIn({ text, inView = false }: { text: string; inView?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const sceneTrigger = useContext(ScrollGradientSceneContext);
  const words = text.split(" ");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = element.querySelectorAll<HTMLElement>("[data-word]");
      gsap.fromTo(
        targets,
        { yPercent: 100 },
        {
          yPercent: 0,
          ease: "none",
          stagger: 0.15,
          scrollTrigger: {
            trigger: inView ? element : sceneTrigger?.current ?? element,
            start: inView ? "top 85%" : "top 60%",
            end: inView ? "top 45%" : "bottom 60%",
            scrub: 0.5,
          },
        },
      );
    });

    return () => media.revert();
  }, [inView, sceneTrigger]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={index}>
            <span className="inline-block overflow-hidden align-bottom">
              <span className="inline-block" data-word>
                {word}
              </span>
            </span>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
