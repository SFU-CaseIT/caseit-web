import { Metadata } from "next";
import NetworkDecoration from "@/components/NetworkDecoration";
import AboutIntro from "@/components/about/AboutIntro";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";

export const metadata: Metadata = {
  title: "About PIVOT",
  description:
    "Learn about PIVOT, part of the CaseIT international management information systems case competition.",
};

/**
 * Figma "about-pivot" (551:766) is the About hero recoloured blue: black ->
 * pivotBlue -> rose -> white at the top, and the reverse into a blue footer.
 * The page and footer gradients live in globals.css (red), so this page
 * swaps them for blue with a page-scoped style instead of editing shared CSS.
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
    <main className="pivot-page short-global-background relative -mt-20 overflow-clip pb-[24rem] md:-mt-24 md:pb-[56.125rem]">
      <style>{pivotGradients}</style>
      {/* Pinned, scroll-scrubbed gradient (as on Home); --caseit-gradient is blue here via pivotGradients. */}
      {/* end="bottom center": the hero copy is white; on short (mobile) intros a full
          scrub would reach rose while it is still on screen. */}
      <StickyGradientBackground className="pt-[13rem] md:pt-[21.8125rem]" end="bottom center">
        <AboutIntro missionOffset="pivot" />
      </StickyGradientBackground>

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
