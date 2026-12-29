"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

export type MapRoute = {
  name: string;
  d: string;
};

export type MapPoint = {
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
const LINE_STAGGER = 0.02;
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
  const mapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mapRef, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const show = inView || reduceMotion;
  const instant = reduceMotion ? { duration: 0 } : undefined;
  const pos = (node: MapPoint) => ({
    left: `${(node.x / width) * 100}%`,
    top: `${(node.y / height) * 100}%`,
  });

  return (
    <div>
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

          {points.map((point) => (
            <span className="absolute -translate-x-1/2 -translate-y-1/2" key={`${point.x}-${point.y}`} style={pos(point)}>
              <motion.span
                animate={show ? { opacity: 1, scale: 1 } : undefined}
                className="block h-1.5 w-1.5 rounded-full bg-redDark md:h-2 md:w-2"
                initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
                transition={instant ?? { duration: 0.3, ease: EASE_OUT, delay: NODE_DELAY }}
              />
            </span>
          ))}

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
    </div>
  );
}
