"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { useDismissOnOutsideClick } from "@/components/useDismissOnOutsideClick";

export type MapRoute = {
  name: string;
  d: string;
};

export type MapNode = {
  name: string;
  x: number;
  y: number;
};

type GlobalMapRoutesProps = {
  routes: MapRoute[];
  nodes: MapNode[];
  target: MapNode;
  width: number;
  height: number;
};

// ---- Tweakables -----------------------------------------------------------
const EASE_OUT = [0, 0, 0.2, 1] as const;
const LINE_DURATION = 1.2; // seconds per line
const LINE_STAGGER = 0.03; // seconds between lines starting
const NODE_DELAY = 0.1; // seconds before city dots fade in
const TAG_DELAY = 0.15; // seconds before the CaseIT tag pops in
const TAG_DURATION = 0.4;
// ---------------------------------------------------------------------------

export default function GlobalMapRoutes({
  routes,
  nodes,
  target,
  width,
  height,
}: GlobalMapRoutesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const show = inView || reduceMotion;
  const instant = reduceMotion ? { duration: 0 } : undefined;
  // City whose label was opened by a tap (touch screens have no hover).
  const [tapped, setTapped] = useState<string | null>(null);
  const closeTapped = useCallback(() => setTapped(null), []);
  useDismissOnOutsideClick(ref, tapped !== null, closeTapped);
  // Labels near the map's sides open inwards so they never stick out of the page.
  const labelAlign = (node: MapNode) =>
    node.x > width * 0.85
      ? "right-0"
      : node.x < width * 0.15
        ? "left-0"
        : "left-1/2 -translate-x-1/2";
  const pos = (node: MapNode) => ({
    left: `${(node.x / width) * 100}%`,
    top: `${(node.y / height) * 100}%`,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      ref={ref}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${width} ${height}`}
      >
        {routes.map((route, i) => {
          const delay = i * LINE_STAGGER;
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
                  pathLength: {
                    duration: LINE_DURATION,
                    ease: EASE_OUT,
                    delay,
                  },
                  opacity: { duration: 0.01, delay },
                }
              }
            />
          );
        })}
      </svg>

      {/* City dots. Hover (or tap) a dot to show its name. */}
      {nodes.map((node) => {
        const open = tapped === node.name;
        return (
          <div
            className={`group pointer-events-auto absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-default items-center justify-center hover:z-20 ${open ? "z-20" : ""}`}
            key={node.name}
            onClick={() => setTapped(open ? null : node.name)}
            style={pos(node)}
          >
            <motion.span
              animate={show ? { opacity: 1, scale: 1 } : undefined}
              className="block h-1.5 w-1.5 rounded-full bg-redDark md:h-2 md:w-2"
              initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
              transition={
                instant ?? { duration: 0.3, ease: EASE_OUT, delay: NODE_DELAY }
              }
            />
            <span
              className={`absolute bottom-full ${labelAlign(node)} whitespace-nowrap rounded-[3px] bg-black px-2 py-1 font-din text-xs font-medium leading-tight text-white transition duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 md:text-sm ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
            >
              {node.name}
            </span>
          </div>
        );
      })}

      {/* Vancouver: dot plus the CaseIT tag, always shown, above everything. */}
      <div className="absolute z-30" style={pos(target)}>
        <motion.span
          animate={show ? { opacity: 1, scale: 1 } : undefined}
          className="absolute left-0 top-0 block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-redDark md:h-2.5 md:w-2.5"
          initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
          transition={
            instant ?? {
              duration: TAG_DURATION,
              ease: EASE_OUT,
              delay: TAG_DELAY,
            }
          }
        />
        <div className="absolute bottom-2 left-0 -translate-x-1/2 md:bottom-3">
          <motion.div
            animate={show ? { opacity: 1, scale: 1 } : undefined}
            className="origin-bottom whitespace-nowrap rounded-[3px] bg-redDark px-2.5 py-1 font-din text-xs font-medium leading-tight text-white md:px-5 md:py-2 md:text-[0.9375rem]"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
            transition={
              instant ?? {
                duration: TAG_DURATION,
                ease: EASE_OUT,
                delay: TAG_DELAY,
              }
            }
          >
            CaseIT
          </motion.div>
        </div>
      </div>
    </div>
  );
}
