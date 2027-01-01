import type { ReactNode } from "react";
import FadeIn from "@/components/ui/FadeIn";

type PageHeroProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Classes for the hero section (defaults to the shared site-container hero). */
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

const defaultClassName = "site-container max-w-[68.25rem] py-24 text-white";

/** Shared subpage hero: title + description over the pinned gradient. */
export default function PageHero({
  title,
  description,
  className = defaultClassName,
  titleClassName = "",
  descriptionClassName = "",
}: PageHeroProps) {
  return (
    <section className={className}>
      <FadeIn>
        <h1 className={`page-hero-title${titleClassName ? ` ${titleClassName}` : ""}`}>{title}</h1>
        {description ? (
          <p className={`page-hero-description${descriptionClassName ? ` ${descriptionClassName}` : ""}`}>
            {description}
          </p>
        ) : null}
      </FadeIn>
    </section>
  );
}
