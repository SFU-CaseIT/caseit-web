import Link from "next/link";
import type { ReactNode } from "react";

type ScheduleLinkProps = {
  href: string;
  children: ReactNode;
};

/**
 * Inline text link with an arrow that slides in on hover.
 * Figma annotation on 440:2140: "make 'full schedule' into a link that
 * animates with arrow on hover".
 */
export default function ScheduleLink({ href, children }: ScheduleLinkProps) {
  return (
    <Link
      className="group relative inline-flex items-baseline underline decoration-1 underline-offset-[0.2em] after:absolute after:inset-x-0 after:-bottom-[0.2em] after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] motion-reduce:after:transition-none"
      href={href}
    >
      {children}
      {/* The arrow's slot grows from 0 on hover, so no gap shows at rest. */}
      <span
        aria-hidden="true"
        className="inline-flex w-0 self-center overflow-hidden transition-[width] duration-200 ease-[cubic-bezier(0,0,0.2,1)] group-hover:w-[0.95em] group-focus-visible:w-[0.95em] motion-reduce:transition-none"
      >
        <svg
          className="ml-[0.25em] h-[0.7em] w-[0.7em] shrink-0 -translate-x-1 opacity-0 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0,0,0.2,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
          fill="none"
          viewBox="0 0 16 16"
        >
          <path
            d="M2 8h11m-4-4 4 4-4 4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      </span>
    </Link>
  );
}
