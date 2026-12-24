"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { useDismissOnOutsideClick } from "@/components/useDismissOnOutsideClick";

export type MapRoute = {
  name: string;
  d: string;
};

export type MapPoint = {
  name: string;
  x: number;
  y: number;
};

type GlobalMapRoutesProps = {
  children: ReactNode;
  routes: MapRoute[];
  points: MapPoint[];
  target: MapPoint;
  width: number;
  height: number;
};

const EASE_OUT = [0, 0, 0.2, 1] as const;
const LINE_DURATION = 1.2;
const LINE_STAGGER = 0.03;
const NODE_DELAY = 0.1;
const TAG_DELAY = 0.15;
const TAG_DURATION = 0.4;

export default function GlobalMapRoutes({
  children,
  routes,
  points,
  target,
  width,
  height,
}: GlobalMapRoutesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mapRef, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const show = inView || reduceMotion;
  const instant = reduceMotion ? { duration: 0 } : undefined;
  const [selected, setSelected] = useState<string | null>(null);
  const clearSelected = useCallback(() => setSelected(null), []);
  useDismissOnOutsideClick(ref, selected !== null, clearSelected);
  const labelAlign = (node: MapPoint) =>
    node.x > width * 0.6
      ? "right-0"
      : node.x < width * 0.4
        ? "left-0"
        : "left-1/2 -translate-x-1/2";
  const pos = (node: MapPoint) => ({
    left: `${(node.x / width) * 100}%`,
    top: `${(node.y / height) * 100}%`,
  });
  const toggle = (name: string) =>
    setSelected((current) => current === name ? null : name);

  return (
    <div onKeyDown={(event) => {
      if (event.key === "Escape") clearSelected();
    }} ref={ref}>
      <div className="relative" ref={mapRef}>
        {children}
        <div className="pointer-events-none absolute inset-0">
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${width} ${height}`}
          >
            {routes.map((route, index) => {
              const delay = index * LINE_STAGGER;
              return (
                <motion.path
                  animate={show ? { pathLength: 1, opacity: 1 } : undefined}
                  className="stroke-redDark [stroke-width:2] md:[stroke-width:1.5]"
                  d={route.d}
                  fill="none"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  key={route.name}
                  strokeLinecap="round"
                  transition={
                    instant ?? {
                      pathLength: { duration: LINE_DURATION, ease: EASE_OUT, delay },
                      opacity: { duration: 0.01, delay },
                    }
                  }
                />
              );
            })}
          </svg>

          {points.map((point) => {
            const open = selected === point.name;
            return (
              <button
                aria-expanded={open}
                aria-label={`University marker: ${point.name}`}
                className={`group pointer-events-auto absolute flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black hover:z-20 ${open ? "z-20" : ""}`}
                key={point.name}
                onClick={() => toggle(point.name)}
                style={pos(point)}
                type="button"
              >
                <motion.span
                  animate={show ? { opacity: 1, scale: 1 } : undefined}
                  className="block h-1.5 w-1.5 rounded-full bg-redDark md:h-2 md:w-2"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
                  transition={instant ?? { duration: 0.3, ease: EASE_OUT, delay: NODE_DELAY }}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-full ${labelAlign(point)} w-max max-w-[min(18rem,75vw)] rounded-[3px] bg-black px-2 py-1 text-left font-din text-xs font-medium leading-tight text-white transition duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:text-sm ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
                >
                  {point.name}
                </span>
              </button>
            );
          })}

          <div className="absolute z-30" style={pos(target)}>
            <motion.span
              animate={show ? { opacity: 1, scale: 1 } : undefined}
              className="absolute left-0 top-0 block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-redDark md:h-2.5 md:w-2.5"
              initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
              transition={instant ?? { duration: TAG_DURATION, ease: EASE_OUT, delay: TAG_DELAY }}
            />
            <div className="absolute right-2 top-0 -translate-y-1/2 md:right-3">
              <motion.div
                animate={show ? { opacity: 1, scale: 1 } : undefined}
                className="origin-right whitespace-nowrap rounded-[3px] bg-black px-2.5 py-1 font-din text-xs font-medium leading-tight text-white md:px-4 md:py-2 md:text-[0.9375rem]"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                transition={instant ?? { duration: TAG_DURATION, ease: EASE_OUT, delay: TAG_DELAY }}
              >
                CaseIT
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <details className="mt-4 font-dinText text-base">
        <summary className="min-h-11 cursor-pointer py-3 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
          Browse universities
        </summary>
        <ul className="grid gap-1 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point.name}>
              <button
                aria-pressed={selected === point.name}
                className={`min-h-11 w-full rounded px-2 py-2 text-left hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${selected === point.name ? "bg-black/10" : ""}`}
                onClick={() => toggle(point.name)}
                type="button"
              >
                {point.name}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
