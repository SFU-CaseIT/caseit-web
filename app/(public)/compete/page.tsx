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
      <StickyGradientBackground className="min-h-svh pb-[50svh]" extendedStaticGradient>
        <section className="pt-44 text-white md:pt-[18.1875rem]">
          <FadeIn className="site-container max-w-[68.25rem]">
            <h1 className="max-w-[51.625rem] font-din text-[clamp(2.25rem,4.375vw,3.5rem)] font-medium leading-[1.286]">
              Prove Your Business Case Strategy Against the Best in the World
            </h1>
            <p className="mt-3 max-w-[46.375rem] font-dinText text-lg leading-[1.3] md:mt-2 md:text-2xl">
              A rigorous test of technical analysis, financial modeling, and executive
              presentation under strict time limits.
            </p>
          </FadeIn>
        </section>
      </StickyGradientBackground>
      <div className="mt-20 md:mt-24">
        <CompetingInvolves />
      </div>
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
