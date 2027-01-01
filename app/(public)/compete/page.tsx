import type { Metadata } from "next";
import PinnedHero from "@/components/layout/PinnedHero";
import PageHero from "@/components/layout/PageHero";
import { heroGap, pageBottomGap, sectionGap } from "@/components/ui/spacing";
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
    <main className={`relative -mt-20 text-ink md:-mt-24 ${pageBottomGap}`}>
      {/* Bottom padding: the footer gradient (footer::before) starts 18rem above <footer>;
          25.5rem puts its top 120px under the last section, as in Figma (CTA ends 3422, gradient 3542). */}
      <PinnedHero>
        <PageHero
          description="A rigorous test of technical analysis, financial modeling, and executive presentation under strict time limits."
          descriptionClassName="max-w-[46.375rem]"
          title="Prove Your Business Case Strategy Against the Best in the World"
          titleClassName="max-w-[51.625rem]"
        />
      </PinnedHero>
      <div>
        <CompetingInvolves />
      </div>
      <div className={heroGap}>
        <ProcessSteps />
      </div>
      <div className={`bg-ink py-12 md:py-16 ${sectionGap}`} data-header-theme="dark">
        <CompetitorSpotlights />
      </div>
      <div className={sectionGap}>
        <BringYourUniversity />
      </div>
    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;