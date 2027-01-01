import type { ReactNode } from "react";
import FadeIn from "@/components/ui/FadeIn";
import { textStyles, type TextStyle } from "@/components/ui/typography";

type SectionHeadingProps = {
  id: string;
  children: ReactNode;
  /** Figma text style. Defaults to display/lg, the section-title size. */
  variant?: TextStyle;
  center?: boolean;
  className?: string;
  /** Wrap in the scroll-linked FadeIn (default true). */
  fade?: boolean;
};

/** Standard section heading: an h2 on the type scale with a scroll-linked reveal. */
export default function SectionHeading({
  id,
  children,
  variant = "display-lg",
  center = false,
  className = "",
  fade = true,
}: SectionHeadingProps) {
  const heading = (
    <h2
      className={`${textStyles[variant]}${center ? " text-center" : ""}${className ? ` ${className}` : ""}`}
      id={id}
    >
      {children}
    </h2>
  );

  return fade ? <FadeIn inView>{heading}</FadeIn> : heading;
}
