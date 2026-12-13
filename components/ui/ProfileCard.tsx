"use client";

import clsx from "clsx";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { textStyles } from "./typography";

/*
 * about-revised "Hire Our Team" cards (242:9811 …, grid 505:4292).
 * #111 card, radius 12, padding 56/40, gap 80; 186px round photo; name Desktop/h2 32 and role
 * Desktop/body/lg 24, centred, white.
 * Hover (first card in Figma): background becomes the brand gradient
 *   linear-gradient(180deg, #000 0%, #be3b35 57.47%, #d8c7c7 114.94%)
 * and an "Open resume ↗" pill (#111, radius 100, padding 12/26, DIN Regular 24) appears.
 * Figma annotation: "animate gradient and cursor becomes link to resume", so the gradient
 * fades in (300ms ease-out) and the pill follows the pointer; the whole card is the link.
 */

type ProfileCardProps = {
  name: string;
  role: string;
  photoSrc?: string;
  /** Resume URL. Without it the card is static (no hover). */
  resumeHref?: string;
  className?: string;
};

export default function ProfileCard({ name, role, photoSrc, resumeHref, className }: ProfileCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  const onMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPointer({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  const body = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px] bg-[linear-gradient(180deg,#000000_0%,#be3b35_57.47%,#d8c7c7_114.94%)] opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <span className="relative block size-[clamp(8rem,14.5vw,11.625rem)] overflow-hidden rounded-full bg-[#3a3a3a]">
        {photoSrc && <Image alt="" className="object-cover" fill sizes="186px" src={photoSrc} />}
      </span>
      <span className="relative mt-[clamp(2.5rem,6vw,5rem)] flex flex-col items-center gap-[14px] text-center text-white">
        <span className={textStyles.h2}>{name}</span>
        <span className={textStyles["body-lg"]}>{role}</span>
      </span>
      {resumeHref && (
        <span
          aria-hidden="true"
          className={clsx(
            "pointer-events-none absolute left-0 top-0 z-10 inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-[#111111] px-[26px] py-3 font-dinText text-[20px] leading-normal text-white transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)] md:text-[24px]",
            pointer ? "opacity-100" : "opacity-0",
          )}
          style={{ transform: `translate(${(pointer?.x ?? 0) + 12}px, ${(pointer?.y ?? 0) + 12}px)` }}
        >
          Open resume
          <svg className="size-3" fill="none" viewBox="0 0 11 11">
            <path d="M0.35 10.5 10.35 0.5M10.35 10.5V0.5H0.35" stroke="currentColor" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </>
  );

  const classes = clsx(
    "group relative flex flex-col items-center overflow-visible rounded-[12px] bg-[#111111] px-10 py-14 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be3b35]",
    resumeHref && "cursor-none",
    className,
  );

  if (!resumeHref) {
    return <article className={classes}>{body}</article>;
  }
  return (
    <a
      aria-label={`Open ${name}'s resume`}
      className={classes}
      href={resumeHref}
      onPointerLeave={() => setPointer(null)}
      onPointerMove={onMove}
      ref={ref}
      rel="noreferrer"
      target="_blank"
    >
      {body}
    </a>
  );
}
