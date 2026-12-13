import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import BringYourUniversity from "@/components/compete/BringYourUniversity";
import CompetingInvolves from "@/components/compete/CompetingInvolves";
import CompetitorSpotlights from "@/components/compete/CompetitorSpotlights";
import ProcessSteps from "@/components/compete/ProcessSteps";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";

export const metadata: Metadata = {
  title: "Compete",
  description:
    "Learn how university teams can take part in CaseIT, an international management information systems case competition in Vancouver.",
};

/** Figma "compete-revised" (296:1426). */
export default function Compete() {
  return (
    <main className="short-global-background relative -mt-20 pb-[22rem] text-[#111111] md:-mt-24 md:pb-[50.5rem]">
      {/* Bottom padding: the footer gradient (footer::before) starts 18rem above <footer>;
          25.5rem puts its top 120px under the last section, as in Figma (CTA ends 3422, gradient 3542). */}
      {/* Opening sections sit on the pinned, scroll-scrubbed gradient (as on Home). */}
      <StickyGradientBackground>
        {/* Hero (Figma 296:1427): copy sits at x=93, y=291 inside a 1005px gradient band. */}
        <section className="min-h-[36rem] px-6 pb-16 pt-44 text-white md:min-h-[62.8125rem] md:px-[clamp(1.5rem,7.27vw,5.8125rem)] md:pt-[18.1875rem]">
          <FadeIn>
            <h1 className="max-w-[51.625rem] font-din text-[clamp(2.25rem,4.375vw,3.5rem)] font-medium leading-[1.286]">
              Prove Your Business Case Strategy Against the Best in the World
            </h1>
            <p className="mt-3 max-w-[46.375rem] font-dinText text-lg leading-[1.3] md:mt-2 md:text-2xl">
              A rigorous test of technical analysis, financial modeling, and executive
              presentation under strict time limits.
            </p>
          </FadeIn>
        </section>

        {/* Vertical rhythm from Figma: 172 → 199 → 243 → 243 px between blocks. */}
        <div className="mt-16 md:mt-[10.75rem]">
          <CompetingInvolves />
        </div>
      </StickyGradientBackground>
      <div className="mt-28 md:mt-[12.4375rem]">
        <ProcessSteps />
      </div>
      <div className="mt-28 md:mt-[15.1875rem]">
        <CompetitorSpotlights />
      </div>
      <div className="mt-28 md:mt-[15.1875rem]">
        <BringYourUniversity />
      </div>
    </main>
  );
}
