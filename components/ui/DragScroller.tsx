"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

const DRAG_THRESHOLD = 4;

type DragScrollerProps = {
  children: ReactNode;
  /** Accessible name of the scrollable region. */
  label: string;
  className?: string;
};

/**
 * Horizontal row that scrolls by touch, trackpad, mouse drag or keyboard, and
 * fades whichever edge has more content beyond it.
 */
export default function DragScroller({ children, label, className }: DragScrollerProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; scrollLeft: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const momentumRef = useRef(0);
  const velocityRef = useRef(0);
  const lastPointRef = useRef<{ x: number; time: number } | null>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [dragging, setDragging] = useState(false);
  const scrollable = edges.left || edges.right;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      setEdges({ left: viewport.scrollLeft > 1, right: maxScroll - viewport.scrollLeft > 1 });
    };
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild);
    viewport.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", update);
      if (momentumRef.current) cancelAnimationFrame(momentumRef.current);
    };
  }, []);

  const stopMomentum = () => {
    if (momentumRef.current) {
      cancelAnimationFrame(momentumRef.current);
      momentumRef.current = 0;
    }
  };

  const startMomentum = (viewport: HTMLDivElement, initialVelocity: number) => {
    if (Math.abs(initialVelocity) < 0.05) return;
    let velocity = initialVelocity;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(now - last, 32);
      last = now;
      velocity *= Math.pow(0.95, dt / 16);
      const before = viewport.scrollLeft;
      viewport.scrollLeft -= velocity * dt;
      if (viewport.scrollLeft === before) velocity = 0;
      if (Math.abs(velocity) > 0.02) {
        momentumRef.current = requestAnimationFrame(step);
      } else {
        momentumRef.current = 0;
      }
    };
    momentumRef.current = requestAnimationFrame(step);
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.button !== 0 || !scrollable) return;
    stopMomentum();
    velocityRef.current = 0;
    lastPointRef.current = null;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.buttons === 0) {
      endDrag();
      return;
    }
    const distance = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(distance) < DRAG_THRESHOLD) return;
      // Capture only once it is a drag, so plain clicks still reach the content.
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      window.getSelection()?.removeAllRanges();
      setDragging(true);
    }
    event.preventDefault();
    event.currentTarget.scrollLeft = drag.scrollLeft - distance;

    const now = event.timeStamp;
    const last = lastPointRef.current;
    if (last) {
      const dt = now - last.time;
      if (dt > 0) velocityRef.current = (event.clientX - last.x) / dt;
    }
    lastPointRef.current = { x: event.clientX, time: now };
  };

  const endDrag = () => {
    const viewport = viewportRef.current;
    if (dragRef.current?.moved && viewport) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      });
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        startMomentum(viewport, velocityRef.current);
      }
    }
    dragRef.current = null;
    lastPointRef.current = null;
    velocityRef.current = 0;
    setDragging(false);
  };

  const jumpToEnd = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || (event.key !== "Home" && event.key !== "End")) return;
    event.preventDefault();
    event.currentTarget.scrollTo({
      left: event.key === "Home" ? 0 : event.currentTarget.scrollWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const mask = scrollable
    ? `linear-gradient(to right, ${edges.left ? "transparent, black 10%" : "black"}, ${edges.right ? "black 90%, transparent" : "black"})`
    : undefined;

  return (
    <div className={clsx("has-[>:focus-visible]:outline-2 has-[>:focus-visible]:outline-offset-2 has-[>:focus-visible]:outline-solid", className)}>
      <div
        aria-label={label}
        className={clsx(
          "w-full overflow-x-auto [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden",
        scrollable && (dragging ? "cursor-grabbing select-none [&_*]:cursor-grabbing" : "cursor-grab"),
        )}
        onClickCapture={(event) => {
          if (!suppressClickRef.current) return;
          event.preventDefault();
          event.stopPropagation();
        }}
        onDragStart={(event) => event.preventDefault()}
        onKeyDown={jumpToEnd}
        onPointerCancel={endDrag}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        ref={viewportRef}
        role="region"
        style={{ maskImage: mask }}
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}
