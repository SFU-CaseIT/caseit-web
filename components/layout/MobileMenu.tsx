"use client";

import clsx from "clsx";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { openCookieSettings } from "@/components/layout/ClarityAnalytics";

type MenuLink = { label: string; href: string; external?: boolean };
export type MenuEntry = MenuLink | { label: string; links: MenuLink[] };

type MobileMenuProps = {
  entries: MenuEntry[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Whether the page behind the header is light, so the glass tint stays readable. */
  light: boolean;
};

const row =
  "flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-3 text-left transition-colors hover:bg-current/10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current";

export default function MobileMenu({ entries, open, onOpenChange, light }: MobileMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  if (!open && expanded !== null) setExpanded(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        onOpenChange(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onOpenChange(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, onOpenChange]);

  const menuLink = ({ label, href, external }: MenuLink) =>
    external ? (
      <a className={row} href={href} onClick={() => onOpenChange(false)} rel="noreferrer" target="_blank">
        {label}
      </a>
    ) : (
      <Link className={row} href={href} onClick={() => onOpenChange(false)}>
        {label}
      </Link>
    );

  return (
    <div className="relative lg:hidden" ref={containerRef}>
      <button
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="flex size-11 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        onClick={() => onOpenChange(!open)}
        ref={buttonRef}
        type="button"
      >
        <svg aria-hidden="true" className="size-10" fill="none" viewBox="0 0 24 24">
          <path
            d={open ? "M6 6l12 12M6 18 18 6" : "M3 6h18M3 12h18M3 18h18"}
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </svg>
      </button>

      <div
        className={clsx(
          "absolute right-0 top-full z-10 mt-3 max-h-[calc(100svh-7rem)] w-[min(20rem,calc(100vw-3rem))] origin-top-right overflow-y-auto overscroll-contain rounded-2xl border p-2 text-xl leading-none shadow-xl backdrop-blur-xl transition-[opacity,scale,visibility] duration-200 ease-out [text-shadow:none] motion-reduce:transition-none",
          light ? "border-black/10 bg-white/70 text-black" : "border-white/20 bg-black/50 text-white",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
        id="mobile-menu"
      >
        <ul>
          {entries.map((entry) => {
            if (!("links" in entry)) return <li key={entry.label}>{menuLink(entry)}</li>;

            const isExpanded = expanded === entry.label;
            const panelId = `mobile-menu-${entry.label.replace(/\s+/g, "-").toLowerCase()}`;
            return (
              <li key={entry.label}>
                <button
                  aria-controls={panelId}
                  aria-expanded={isExpanded}
                  className={row}
                  onClick={() => setExpanded(isExpanded ? null : entry.label)}
                  type="button"
                >
                  {entry.label}
                  <svg
                    aria-hidden="true"
                    className={clsx("size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none", isExpanded && "rotate-180")}
                    fill="none"
                    viewBox="0 0 12 12"
                  >
                    <path d="m2 4.5 4 4 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </button>
                <div
                  className={clsx(
                    "grid transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none",
                    isExpanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                  )}
                  id={panelId}
                >
                  <ul className="min-h-0 overflow-hidden pl-4 text-lg">
                    {entry.links.map((link) => (
                      <li key={link.href}>{menuLink(link)}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
          <li className="mt-1 border-t border-current/20 pt-1 text-lg">
            <button
              className={row}
              onClick={() => {
                onOpenChange(false);
                openCookieSettings(buttonRef.current);
              }}
              type="button"
            >
              Cookie settings
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
