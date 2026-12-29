import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import PinnedHero from "@/components/layout/PinnedHero";
import BringYourUniversity from "@/components/compete/BringYourUniversity";
import CompetingInvolves from "@/components/compete/CompetingInvolves";
import CompetitorSpotlights from "@/components/compete/CompetitorSpotlights";
import ProcessSteps from "@/components/compete/ProcessSteps";

export const metadata: Metadata = {
  title: "Compete",
  description:
    "Learn how university teams can take part in CaseIT, an international management information systems case competition in Vancouver.",
};

/** Figma "compete-revised" (296:1426). */
export default function Compete() {
  return (
    <main className="relative -mt-20 pb-[22rem] text-[#111111] md:-mt-24 md:pb-[50.5rem]">
      {/* Bottom padding: the footer gradient (footer::before) starts 18rem above <footer>;
          25.5rem puts its top 120px under the last section, as in Figma (CTA ends 3422, gradient 3542). */}
      <PinnedHero>
        <section className="site-container max-w-[68.25rem] py-24 text-white">
          <FadeIn>
            <h1 className="page-hero-title max-w-[51.625rem]">
              Prove Your Business Case Strategy Against the Best in the World
            </h1>
            <p className="page-hero-description max-w-[46.375rem]">
              A rigorous test of technical analysis, financial modeling, and executive
              presentation under strict time limits.
            </p>
          </FadeIn>
        </section>
      </PinnedHero>
      <div>
        <CompetingInvolves />
      </div>
      <div className="mt-28 md:mt-[12.4375rem]">
        <ProcessSteps />
      </div>
      <div className="mt-28 bg-[#111111] py-12 md:mt-[15.1875rem] md:py-16" data-header-theme="dark">
        <CompetitorSpotlights />
      </div>
      <div className="mt-28 md:mt-[15.1875rem]">
        <BringYourUniversity />
      </div>
    </main>
  );
}
