"use client";

import createGlobe, { type COBEOptions, type Marker } from "cobe";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useGlobalCommunity } from "@/components/about/GlobalCommunityContext";
import {
  HOST,
  INSTITUTIONS_2027,
  INSTITUTIONS_ALL,
  type GlobeInstitution,
} from "@/components/about/globeInstitutions";

// ---- Tweakables -----------------------------------------------------------
/** cobe colours are 0–1 RGB. */
const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const GLOBE_CONFIG = {
  dark: 0,
  /** Sphere colour, matches the old placeholder #E0D8D8. */
  baseColor: rgb("#E0D8D8"),
  /** --caseit-red */
  markerColor: rgb("#BE3B35"),
  /** Halo around the sphere; kept dim so it melts into the #111111 section. */
  glowColor: rgb("#4A4545"),
  /** Number of land dots. Lower = sparser, closer to the site's dot map. */
  mapSamples: 9000,
  /** How dark the land dots read against the base colour. */
  mapBrightness: 5,
  /** Shading falloff towards the edge. Lower = flatter. */
  diffuse: 1.1,
  /** Pop-up height of marker discs (0 = flat on the surface). */
  markerElevation: 0.01,
} satisfies Partial<COBEOptions>;

const HOST_MARKER_SIZE = 0.07;
const SCHOOL_MARKER_SIZE = 0.035;
/** Tilt towards the viewer, in radians. Higher shows more of the north. */
const THETA = 0.35;
/** Auto-rotation speed, radians per second. */
const AUTO_SPEED = 0.12;
/** Momentum decay after a drag, ms. Exponential decay reads as ease-out. */
const MOMENTUM_TAU = 380;
/** Fastest fling after a drag, radians per ms. */
const MAX_FLING = 0.004;
/** Drag sensitivity: dragging across the globe's full width turns it this far. */
const DRAG_RADIANS_PER_WIDTH = Math.PI;
/** Gap between the Vancouver dot and the label, px. */
const LABEL_GAP = 14;
/** Keep the label this far inside the viewport edge, px. */
const VIEWPORT_MARGIN = 12;
/** Schools closer than this (degrees) share one dot and one label. */
const CLUSTER_DEGREES = 0.5;
/** How close the pointer must be to a dot to show its name, px. */
const HIT_RADIUS = 16;
/** Same look as the Simon Fraser University label on the page. */
const SCHOOL_LABEL_CLASS =
  "block rounded-lg bg-[var(--caseit-red)] px-5 py-2 font-din text-xl font-medium leading-[1.3] text-white";
// ---------------------------------------------------------------------------

/** The cobe sphere is 80% of its canvas, so the canvas overhangs the old circle by 12.5% a side. */
const CANVAS_OVERHANG = "-12.5%";
const HOST_ID = "caseit-host";

/** phi that puts a longitude in the middle of the globe's face. */
const phiFor = (lng: number) => Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2);
const HOME_PHI = phiFor(HOST.lng);

type SchoolGroup = { id: string; lat: number; lng: number; names: string[] };

const slug = (name: string) =>
  "s-" +
  name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Same-city schools (e.g. the three in Hong Kong) become one dot listing every name. */
function groupSchools(schools: GlobeInstitution[]): SchoolGroup[] {
  const groups: SchoolGroup[] = [];
  for (const school of schools) {
    const near = groups.find(
      (g) =>
        Math.hypot(g.lat - school.lat, g.lng - school.lng) < CLUSTER_DEGREES,
    );
    if (near) near.names.push(school.name);
    else
      groups.push({
        id: slug(school.name),
        lat: school.lat,
        lng: school.lng,
        names: [school.name],
      });
  }
  return groups;
}

type CaseitGlobeProps = {
  /** Red label pinned next to Vancouver. */
  label?: ReactNode;
  ariaLabel?: string;
  className?: string;
};

export default function CaseitGlobe({
  label,
  ariaLabel = "Globe showing the universities that compete at CaseIT, with Simon Fraser University in Vancouver as the host",
  className = "",
}: CaseitGlobeProps) {
  const { filter } = useGlobalCommunity();
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const setGroupsRef = useRef<(groups: SchoolGroup[]) => void>(() => {});
  /** The dot whose name label is open (hover or tap). */
  const [active, setActive] = useState<SchoolGroup | null>(null);

  const groups = useMemo(
    () =>
      groupSchools(filter === "2027" ? INSTITUTIONS_2027 : INSTITUTIONS_ALL),
    [filter],
  );

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // cobe wraps its canvas in a div of its own, so the canvas is made here
    // rather than by React, and the whole subtree is cleared on unmount.
    const canvas = document.createElement("canvas");
    canvas.style.cssText =
      "display:block;width:100%;height:100%;cursor:grab;touch-action:pan-y";
    host.prepend(canvas);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let size = host.offsetWidth || 1;
    let hostLeft = host.getBoundingClientRect().left;

    let phi = HOME_PHI;
    let velocity = 0; // rad/ms from drag momentum
    let dragging = false;
    let lastX = 0;
    let lastMoveTime = 0;
    let inView = false;
    let frame = 0;
    let lastTime = 0;
    let downX = 0;
    let downY = 0;
    let activeGroup: SchoolGroup | null = null;
    let currentGroups: SchoolGroup[] = [];

    const globe = createGlobe(canvas, {
      ...GLOBE_CONFIG,
      devicePixelRatio: dpr,
      width: size,
      height: size,
      phi,
      theta: THETA,
      markers: [],
    });

    // cobe adds an anchor div (positioned in % of its wrapper) for every marker
    // with an id, appended in marker order the first time that id appears. The
    // anchor-name style that names them is dropped in browsers without CSS
    // anchor positioning, so they're matched to ids here by tracking additions.
    const wrapper = canvas.parentElement as HTMLElement;
    const anchors = new Map<string, HTMLElement>();
    const anchorPoint = (id: string) => {
      const a = anchors.get(id);
      if (!a) return null;
      return {
        x: (parseFloat(a.style.left) / 100) * size,
        y: (parseFloat(a.style.top) / 100) * size,
      };
    };
    const isVisible = (id: string) =>
      getComputedStyle(document.documentElement)
        .getPropertyValue(`--cobe-visible-${id}`)
        .trim() !== "";

    const setMarkers = (groups: SchoolGroup[]) => {
      currentGroups = groups;
      const markers: Marker[] = [
        ...groups.map((g) => ({
          location: [g.lat, g.lng] as [number, number],
          size: SCHOOL_MARKER_SIZE,
          id: g.id,
        })),
        { location: [HOST.lat, HOST.lng], size: HOST_MARKER_SIZE, id: HOST_ID },
      ];
      const known = new Set(anchors.values());
      const newIds = markers
        .map((m) => m.id as string)
        .filter((id) => !anchors.has(id));
      globe.update({ markers });
      const added = Array.from(wrapper.children).filter(
        (el): el is HTMLElement =>
          el instanceof HTMLDivElement && !known.has(el),
      );
      newIds.forEach((id, i) => added[i] && anchors.set(id, added[i]));
      for (const [id, el] of anchors) if (!el.isConnected) anchors.delete(id);
      if (activeGroup && !groups.some((g) => g.id === activeGroup?.id))
        activate(null);
    };
    setGroupsRef.current = setMarkers;

    const activate = (group: SchoolGroup | null) => {
      if (group?.id === activeGroup?.id) return;
      activeGroup = group;
      setActive(group);
      canvas.style.cursor = dragging ? "grabbing" : group ? "pointer" : "grab";
      // Without a running loop, place the new label once it has rendered.
      if (!frame) requestAnimationFrame(render);
    };

    /** The front-facing school dot nearest the pointer, if one is within reach. */
    const hitTest = (clientX: number, clientY: number) => {
      const rect = host.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      let best: SchoolGroup | null = null;
      let bestDist = HIT_RADIUS;
      for (const g of currentGroups) {
        const p = anchorPoint(g.id);
        if (!p) continue;
        const d = Math.hypot(p.x - px, p.y - py);
        if (d < bestDist && isVisible(g.id)) {
          best = g;
          bestDist = d;
        }
      }
      return best;
    };

    const placeTip = () => {
      const tip = tipRef.current;
      if (!tip || !activeGroup) return;
      const p = anchorPoint(activeGroup.id);
      if (!p) return;
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      const maxLeft =
        document.documentElement.clientWidth - VIEWPORT_MARGIN - hostLeft - w;
      const left = Math.max(
        Math.min(p.x - w / 2, maxLeft),
        VIEWPORT_MARGIN - hostLeft,
      );
      tip.style.transform = `translate3d(${left}px, ${p.y - h - LABEL_GAP}px, 0)`;
    };

    const placeLabel = () => {
      const pin = labelRef.current;
      const p = anchorPoint(HOST_ID);
      if (!pin || !p) return;
      const { x, y } = p;
      const w = pin.offsetWidth;
      const h = pin.offsetHeight;
      const maxLeft =
        document.documentElement.clientWidth - VIEWPORT_MARGIN - hostLeft - w;
      let left = x + LABEL_GAP;
      let top = y - h / 2;
      if (left > maxLeft) {
        // Not enough room on the right (narrow screens): sit above the dot instead.
        left = Math.max(
          Math.min(x - w / 2, maxLeft),
          VIEWPORT_MARGIN - hostLeft,
        );
        top = y - h - LABEL_GAP;
      }
      pin.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    };

    const render = () => {
      globe.update({ phi });
      placeLabel();
      placeTip();
    };

    const tick = (time: number) => {
      const dt = lastTime ? Math.min(time - lastTime, 64) : 16;
      lastTime = time;
      if (!dragging) {
        if (!reducedMotion.matches) {
          // Hold still while a school's name is open so the dot stays under the pointer.
          if (!activeGroup) phi += (AUTO_SPEED / 1000) * dt;
          phi += velocity * dt;
          velocity *= Math.exp(-dt / MOMENTUM_TAU);
          if (Math.abs(velocity) < 1e-6) velocity = 0;
        }
      }
      render();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || !inView) return;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const sync = () => {
      // Reduced motion: no loop, a still globe that only moves while dragged.
      if (reducedMotion.matches) {
        stop();
        velocity = 0;
        if (!dragging) phi = HOME_PHI;
        render();
      } else if (inView) start();
      else stop();
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      velocity = 0;
      lastX = e.clientX;
      lastMoveTime = e.timeStamp;
      downX = e.clientX;
      downY = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // The pointer is already gone (e.g. a cancelled touch); dragging still works without capture.
      }
      canvas.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) {
        // Mouse hover shows names; touch uses taps (see onPointerUp).
        if (e.pointerType === "mouse") activate(hitTest(e.clientX, e.clientY));
        return;
      }
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) activate(null);
      const delta = ((e.clientX - lastX) / size) * DRAG_RADIANS_PER_WIDTH;
      const dt = Math.max(e.timeStamp - lastMoveTime, 1);
      phi += delta;
      // Smoothed release velocity.
      const v = velocity * 0.6 + (delta / dt) * 0.4;
      velocity = Math.max(-MAX_FLING, Math.min(MAX_FLING, v));
      lastX = e.clientX;
      lastMoveTime = e.timeStamp;
      if (!frame) render();
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId))
        canvas.releasePointerCapture(e.pointerId);
      // A tap (no real movement) opens the nearest dot's name, or closes it.
      const tapped = Math.hypot(e.clientX - downX, e.clientY - downY) <= 6;
      if (tapped && e.type === "pointerup") {
        const hit = hitTest(e.clientX, e.clientY);
        // On touch, tapping the open dot again closes it.
        const sameAgain =
          e.pointerType !== "mouse" && hit && hit.id === activeGroup?.id;
        activate(sameAgain ? null : hit);
      }
      canvas.style.cursor = activeGroup ? "pointer" : "grab";
      // A pause before letting go means no fling.
      if (e.timeStamp - lastMoveTime > 80 || reducedMotion.matches)
        velocity = 0;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !dragging) activate(null);
    };
    canvas.addEventListener("pointerleave", onPointerLeave);
    // A tap anywhere off the globe closes an open name.
    const onDocPointerDown = (e: PointerEvent) => {
      if (e.target !== canvas) activate(null);
    };
    document.addEventListener("pointerdown", onDocPointerDown);

    const resizeObserver = new ResizeObserver(() => {
      size = host.offsetWidth || 1;
      hostLeft = host.getBoundingClientRect().left;
      globe.update({ width: size, height: size });
      render();
    });
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) hostLeft = host.getBoundingClientRect().left;
        sync();
      },
      { rootMargin: "100px" },
    );
    intersectionObserver.observe(host);

    reducedMotion.addEventListener("change", sync);
    render();

    return () => {
      stop();
      reducedMotion.removeEventListener("change", sync);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("pointerdown", onDocPointerDown);
      setGroupsRef.current = () => {};
      globe.destroy();
      // Remove cobe's wrapper div (and the canvas inside it).
      canvas.parentElement?.remove();
    };
  }, []);

  // First load and filter switches: swap the markers without rebuilding the globe.
  useEffect(() => {
    setGroupsRef.current(groups);
  }, [groups]);

  return (
    <>
      <div
        aria-label={ariaLabel}
        className={`relative aspect-square w-full ${className}`.trim()}
        role="img"
      >
        <div
          className="pointer-events-auto absolute"
          ref={hostRef}
          style={{ inset: CANVAS_OVERHANG }}
        >
          {label ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)] will-change-transform"
              ref={labelRef}
              style={{ opacity: `var(--cobe-visible-${HOST_ID}, 0)` }}
            >
              {label}
            </div>
          ) : null}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)] will-change-transform"
            ref={tipRef}
            style={{
              opacity: active ? `var(--cobe-visible-${active.id}, 0)` : 0,
            }}
          >
            {active ? (
              <span className={SCHOOL_LABEL_CLASS}>
                {active.names.map((name) => (
                  <span className="block whitespace-nowrap" key={name}>
                    {name}
                  </span>
                ))}
              </span>
            ) : null}
          </div>
        </div>
      </div>
      {/* The canvas can't be read aloud, so list every school for screen readers. */}
      <ul className="sr-only">
        {groups
          .flatMap((g) => g.names)
          .map((name) => (
            <li key={name}>{name}</li>
          ))}
      </ul>
    </>
  );
}
