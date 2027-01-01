"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { useDismissOnOutsideClick } from "@/components/ui/useDismissOnOutsideClick";
import ExternalLinkIcon from "@/components/ui/ExternalLinkIcon";

type DropdownProps = {
  label: string;
  links: { label: string; href: string; external?: boolean }[];
};

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      className="nav-dropdown-arrow h-3 w-3"
      fill="none"
      viewBox="0 0 12 12"
    >
      <path
        d="m2 4.5 4 4 4-4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function MenuArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[1em] shrink-0 opacity-0 transition-opacity duration-150 group-hover/nav-item:opacity-100 group-focus-visible/nav-item:opacity-100 motion-reduce:transition-none"
      fill="none"
      viewBox="0 0 12 12"
    >
      <path
        d="M2 6h8m0 0L7 3m3 3L7 9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="0.85"
      />
    </svg>
  );
}

export default function Dropdown({ label, links }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const container = useRef<HTMLDivElement>(null);
  useDismissOnOutsideClick(container, isOpen, () => setIsOpen(false));

  return (
    <div
      ref={container}
      className={`nav-dropdown-root relative${isOpen ? " nav-dropdown-open" : ""}`}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setIsOpen(false);
        }
      }}
      onFocus={() => setIsOpen(true)}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        aria-controls={menuId}
        aria-expanded={isOpen}
        className="flex cursor-pointer items-center gap-2 py-2 text-xl font-normal leading-none tracking-[0em] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        {label}
        <ChevronIcon />
      </button>
      <ul
        className="nav-dropdown absolute left-0 top-full z-10 flex min-w-max flex-col items-start gap-0 pt-1 text-left text-xl font-normal leading-none tracking-[0em] lg:pb-2"
        id={menuId}
      >
        {links.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a
                className="nav-dropdown-item group/nav-item flex items-center gap-2 py-2 pl-0 pr-3 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
                href={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
                <ExternalLinkIcon className="size-[1em] shrink-0 opacity-0 transition-opacity duration-150 group-hover/nav-item:opacity-100 group-focus-visible/nav-item:opacity-100 motion-reduce:transition-none" />
              </a>
            ) : (
              <Link
                className="nav-dropdown-item group/nav-item flex items-center gap-2 py-2 pl-0 pr-3 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
                href={link.href}
              >
                {link.label}
                <MenuArrowIcon />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
