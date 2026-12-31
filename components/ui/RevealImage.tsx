"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { textStyles } from "./typography";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Cover easing, matched to the c2mtl reference: a slow hold, then a fast drop
 * that settles softly. Strong ease-in-out, no overshoot.
 */
const COVER_EASE = [1, 0, 0.25, 0.995] as const;

/** Brand gradient (black → CaseIT red → rose), opaque so it fully hides the image. */
const DEFAULT_GRADIENT = ["#000000", "var(--caseit-red)", "var(--caseit-rose)"];

/*
 * Shared reveal queue. Each image claims the next free start time when it
 * enters the viewport, so images that arrive together fall one after another
 * in entry order, while an image entering alone starts at once.
 */
let nextRevealAt = 0;

function claimRevealDelay(delay: number, stagger: number) {
  const now = performance.now() / 1000;
  const start = Math.max(now + delay, nextRevealAt);
  nextRevealAt = start + stagger;
  return start - now;
}

type RevealImageProps = {
  /** Image URL. Leave empty to show a grey placeholder box. */
  src?: string | null;
  alt: string;
  /** Small uppercase label under the image. */
  caption?: string;
  /** CSS width of the frame, e.g. 300, "18.75rem", "clamp(12rem, 23vw, 19rem)". Defaults to 100% of the parent. */
  width?: number | string;
  /** Frame aspect ratio, e.g. "3 / 2" or 1.5. */
  aspectRatio?: string | number;
  /** Classes for the outer <figure> (positioning, margins). */
  className?: string;
  /** Inline styles for the outer <figure>, e.g. `{ top, left }` for absolute placement. */
  style?: CSSProperties;
  /** Gradient stops for the cover, top to bottom. */
  gradientColors?: string[];
  /** Cover slide duration in seconds. */
  duration?: number;
  /** Minimum delay before the cover slides, in seconds. */
  delay?: number;
  /** Gap in seconds between this reveal and the next image that enters at the same time. */
  stagger?: number;
  /** Scroll parallax distance in px (the figure drifts from +n to -n while crossing the viewport). 0 disables it. */
  parallax?: number;
  /** next/image `sizes` hint. */
  sizes?: string;
};

/**
 * An image hidden under a brand gradient that slides down and away the
 * first time the image scrolls into view. Without `src` it renders a grey
 * placeholder box. With `prefers-reduced-motion` the image shows at once
 * and no parallax runs.
 *
 * @example
 * <RevealImage
 *   src="/imgs/competition-week.webp"
 *   alt="Teams presenting at CaseIT 2026"
 *   caption="Competition week, 2026"
 *   width="clamp(12rem, 23vw, 19rem)"
 *   aspectRatio="3 / 2"
 *   parallax={24}
 *   className="absolute right-0 top-12"
 * />
 */
export default function RevealImage({
  src,
  alt,
  caption,
  width = "100%",
  aspectRatio = "3 / 2",
  className = "",
  style,
  gradientColors = DEFAULT_GRADIENT,
  duration = 1,
  delay = 0,
  stagger = 0.15,
  parallax = 0,
  sizes = "(min-width: 768px) 25vw, 60vw",
}: RevealImageProps) {
  const figureRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { once: true, amount: 0.35 });
  const cover = useAnimationControls();

  useEffect(() => {
    if (!inView || !animate) return;
    cover.start({
      // 101% so no sub-pixel sliver of the cover remains at the bottom edge.
      y: "101%",
      transition: { delay: claimRevealDelay(delay, stagger), duration, ease: COVER_EASE },
    });
  }, [inView, animate, cover, delay, stagger, duration]);

  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    animate && parallax ? [parallax, -parallax] : [0, 0],
  );

  const frameStyle: CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    aspectRatio,
  };

  return (
    <motion.figure ref={figureRef} className={className} style={{ ...style, y }}>
      <div
        ref={frameRef}
        className="relative overflow-hidden bg-grey-100"
        style={frameStyle}
      >
        {src ? (
          <Image alt={alt} className="object-cover" fill sizes={sizes} src={src} />
        ) : (
          <span className="sr-only">{alt}</span>
        )}
        {animate && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0"
            animate={cover}
            initial={{ y: "0%" }}
            style={{
              backgroundImage: `linear-gradient(180deg, ${gradientColors.join(", ")})`,
            }}
          />
        )}
      </div>
      {caption && (
        <figcaption className={`mt-2 uppercase text-black ${textStyles["body-xs"]}`}>
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
