"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState, type MouseEvent, type PointerEvent } from "react";
import CursorCapsule from "./CursorCapsule";

/*
 * about-revised "Hire Our Team" cards (242:9811 …, grid 505:4292).
 * #111 card, radius 12, padding 56/40, gap 80; 186px round photo; name Desktop/h2 32 and role
 * Desktop/body/lg 24, centred, white.
 * Hover (first card in Figma): background becomes the brand gradient
 *   linear-gradient(180deg, #000 0%, #be3b35 57.47%, #d8c7c7 114.94%)
 * and the "Open resume ↗" capsule replaces the cursor. The whole card is the link.
 */

/** Length of the capsule's shrink, and again of its return, before the new tab takes focus. */
const PRESS_MS = 75;

type ProfileCardProps = {
  name: string;
  role: string;
  photoSrc?: string;
  /** Resume URL. Without it the card is static (no hover). */
  resumeHref?: string;
  className?: string;
  /** Render the capsule cursor. Turn off when a parent owns one shared cursor. */
  showCursor?: boolean;
};

export default function ProfileCard({ name, role, photoSrc, resumeHref, className, showCursor = true }: ProfileCardProps) {
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [pressed, setPressed] = useState(false);

  const onMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  // Modified clicks, keyboard and touch keep the browser's own behaviour.
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!pointer || !resumeHref || modified || event.button !== 0 || event.detail === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    setPressed(true);
    window.setTimeout(() => setPressed(false), PRESS_MS);
    window.setTimeout(() => {
      const opened = window.open(resumeHref, "_blank");
      if (opened) opened.opener = null;
    }, PRESS_MS * 2);
  };

  const body = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(180deg,#000000_0%,var(--caseit-red)_57.47%,var(--caseit-rose)_114.94%)] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      />
      {photoSrc ? (
        <Image alt="" className="relative size-[9.5rem] rounded-full object-cover md:size-[11.625rem]" height={186} src={photoSrc} width={186} />
      ) : (
        <span className="relative block size-[9.5rem] rounded-full bg-card-inverse md:size-[11.625rem]" />
      )}
      <div className="relative flex flex-col items-center gap-3.5">
        <h3 className="whitespace-nowrap font-din text-[1.75rem] font-medium leading-none md:text-[2rem]">{name}</h3>
        <p className="font-dinText text-xl leading-none md:text-2xl">{role}</p>
      </div>
    </>
  );

  const classes = clsx(
    "relative flex h-full flex-col items-center gap-14 rounded-xl bg-ink px-6 py-10 text-center text-white md:gap-20 md:px-10 md:py-14",
    className,
  );

  if (!resumeHref) {
    return <article className={classes}>{body}</article>;
  }
  return (
    <a
      aria-label={`Open resume: ${name}, ${role}`}
      className={clsx(
        classes,
        "group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-redDark focus-visible:outline-solid [@media(pointer:fine)]:cursor-none",
      )}
      href={resumeHref}
      onClick={onClick}
      onPointerEnter={onMove}
      onPointerLeave={() => setPointer(null)}
      onPointerMove={onMove}
      rel="noreferrer"
      target="_blank"
    >
      {body}
      {showCursor && <CursorCapsule label="Open resume" position={pointer} pressed={pressed} />}
    </a>
  );
}
