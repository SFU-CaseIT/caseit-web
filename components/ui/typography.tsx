import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * The Figma text styles (Desktop/* and Mobile/*), paired by slot: below `md` the Mobile
 * size applies, from `md` up the Desktop size. Headings are DIN Cond Medium
 * (`font-din font-medium`); body copy is DIN Regular (`font-dinText`). Every Figma style
 * uses "auto" line height and 0 letter spacing, which `leading-normal` matches.
 */
export const textStyles = {
  // Headings: DIN Cond Medium
  "display-xl": "font-din font-medium leading-normal text-[56px] md:text-[96px]",
  "display-lg": "font-din font-medium leading-normal text-[40px] md:text-[56px]",
  "display-md": "font-din font-medium leading-normal text-[32px] md:text-[44px]",
  h1: "font-din font-medium leading-normal text-[28px] md:text-[40px]",
  h2: "font-din font-medium leading-normal text-[24px] md:text-[32px]",
  h3: "font-din font-medium leading-normal text-[22px] md:text-[28px]",
  h4: "font-din font-medium leading-normal text-[18px] md:text-[22px]",
  h5: "font-din font-medium leading-normal text-[17px] md:text-[20px]",
  h6: "font-din font-medium leading-normal text-[16px] md:text-[18px]",
  // Body: DIN Regular
  "body-lg": "font-dinText leading-normal text-[17px] md:text-[24px]",
  // Standard paragraph copy on every page. Mobile is 16px, not Figma's 15px, so body text
  // never drops below 16px on phones.
  "body-md": "font-dinText leading-normal text-[16px] md:text-[20px]",
  "body-sm": "font-dinText leading-normal text-[13px] md:text-[15px]",
  "body-xs": "font-dinText leading-normal text-[12px] md:text-[14px]",
  // Labels (Desktop/label/*; Mobile/label/*)
  "label-din": "font-dinText leading-normal text-[14px] md:text-[15px]",
  "label-md": "font-dinText leading-normal text-[12px] md:text-[14px]",
} as const;

export type TextStyle = keyof typeof textStyles;

type HeadingProps = {
  /** Figma text style. Defaults to Desktop/display/lg (56px), the section-title size used most. */
  variant?: TextStyle;
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
};

/** Section / card heading using a Figma text style. */
export function Heading({ variant = "display-lg", as: Tag = "h2", className, children, id }: HeadingProps) {
  return (
    <Tag className={clsx(textStyles[variant], className)} id={id}>
      {children}
    </Tag>
  );
}

type TextProps = {
  variant?: TextStyle;
  as?: ElementType;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
};

/**
 * Body copy using a Figma text style. Defaults to body-md (20px desktop / 16px mobile), the
 * standard paragraph size. `className` wins over the style (e.g. a tighter `leading-[1.3]`).
 */
export function Text({ variant = "body-md", as: Tag = "p", className, children, style }: TextProps) {
  return (
    <Tag className={twMerge(clsx(textStyles[variant], className))} style={style}>
      {children}
    </Tag>
  );
}
