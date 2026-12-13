import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";
import { textStyles } from "./typography";

/*
 * Figma: components / "Page link" (499:836)  State=Default | Hover
 * Label in DIN Cond Medium (Desktop/h3 28px on pages; the Schedule card's "See full"
 * instance overrides it to Desktop/h6 18px), 16px → arrow, gap 6.
 * Hover: a 2px underline in the brand gradient (#111 → #be3b35 → #d8c7c7) spans the full
 * width under label + arrow. It grows from the left with ease-out.
 */

const SIZES = {
  h3: { text: textStyles.h3, arrow: "size-4" },
  h6: { text: textStyles.h6, arrow: "size-4" },
} as const;

type BaseProps = {
  children: ReactNode;
  /** h3 = 28px (default, page CTAs); h6 = 18px ("See full" inside Schedule). */
  size?: keyof typeof SIZES;
  className?: string;
};

type PageLinkProps = BaseProps &
  (
    | { href: string; onClick?: never; "aria-controls"?: never; "aria-expanded"?: never }
    | {
        href?: never;
        onClick: () => void;
        /** For disclosure buttons (e.g. the Schedule card's "See full"). */
        "aria-controls"?: string;
        "aria-expanded"?: boolean;
      }
  );

function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={clsx("shrink-0", className)} fill="none" viewBox="0 0 16.6667 16.9428">
      <path d="M0 8.4714H16M8 16.4714L16 8.4714L8 0.471405" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.33333" />
    </svg>
  );
}

export default function PageLink({ children, size = "h3", className, ...rest }: PageLinkProps) {
  const s = SIZES[size];
  const classes = clsx(
    "group relative inline-flex items-center gap-[6px] pb-[2px] text-left text-[#111111] focus-visible:outline-none",
    s.text,
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <Arrow className={s.arrow} />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[linear-gradient(90deg,#111111_0%,#be3b35_50%,#d8c7c7_100%)] transition-transform duration-200 ease-[cubic-bezier(0,0,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
    </>
  );

  if ("href" in rest && rest.href) {
    return (
      <Link className={classes} href={rest.href}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      aria-controls={rest["aria-controls"]}
      aria-expanded={rest["aria-expanded"]}
      className={classes}
      onClick={rest.onClick}
      type="button"
    >
      {inner}
    </button>
  );
}
