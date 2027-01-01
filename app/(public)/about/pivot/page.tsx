import { Metadata } from "next";
import NetworkDecoration from "@/components/ui/NetworkDecoration";
import AboutIntro from "@/components/about/AboutIntro";
import PinnedHero from "@/components/layout/PinnedHero";
import { pageBottomGap } from "@/components/ui/spacing";

export const metadata: Metadata = {
  title: "About PIVOT",
  description:
    "Learn about PIVOT, part of the CaseIT international management information systems case competition.",
};

/**
 * Figma "about-pivot" (551:766) is the About hero recoloured blue: black ->
 * pivotBlue -> rose -> white at the top, and the reverse into a blue footer.
 * The global gradient uses this page-scoped blue override; the footer
 * continues into blue without changing the shared gradient styles.
 */
const pivotGradients = `
  body:has(.pivot-page) {
    --caseit-gradient: linear-gradient(
      180deg,
      #000000 0%,
      #0449b0 37.5%,
      var(--caseit-rose) 77.5%,
      #d8c7c700 100%
    );
  }
  body:has(.pivot-page) footer::before {
    background: linear-gradient(
      to bottom,
      #d8c7c700 0%,
      #0449b000 18%,
      #0449b0 58%,
      #000000 100%
    );
  }
`;

export default function AboutPivot() {
  return (
    <main className={`pivot-page relative -mt-20 overflow-clip md:-mt-24 ${pageBottomGap}`}>
      <style>{pivotGradients}</style>
      <PinnedHero>
        <AboutIntro variant="pivot" />
      </PinnedHero>

      {/* After the gradient in DOM order so it paints above it; still positioned against <main>. */}
      <NetworkDecoration
        graphics={[
          {
            crop: { x: 50, y: 20, width: 40, height: 80 },
            left: "-10rem",
            top: "0rem",
            width: "100vw",
            rotation: 60,
            mobile: {
              left: "-14rem",
              top: "10rem",
              width: "34rem",
            },
            opacity: 0.85,
            loading: "eager",
          },
        ]}
      />
    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;