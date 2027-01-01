import type { Metadata } from "next";
import PinnedHero from "@/components/layout/PinnedHero";
import PageHero from "@/components/layout/PageHero";
import { heroGap, pageBottomGap, sectionGap } from "@/components/ui/spacing";
import {
  ApplySection,
  EligibilitySection,
  PortfoliosSection,
  PositionsSection,
  TestimonialsSection,
  joinContainer,
} from "@/components/join/JoinSections";

export const metadata: Metadata = {
  title: "Join the Team",
  description:
    "Learn about joining the CaseIT team and helping organize an international university case competition.",
};

export default function JoinPage() {
  return (
    <main className={`relative -mt-20 md:-mt-24 ${pageBottomGap}`}>
      <PinnedHero>
        <PageHero
          className={`${joinContainer} py-24 text-white`}
          description="CaseIT is completely planned and run by Simon Fraser University undergraduates and faculty. Show your skills early and tackle challenges far beyond regular classes by managing budgets, leading teams, coordinating international logistics, and connecting with global sponsors before graduation."
          descriptionClassName="max-w-[46.375rem]"
          title="Show Your Skills Early and Lead Beyond the Classroom"
          titleClassName="max-w-[51.625rem]"
        />
      </PinnedHero>
      <div>
        <PortfoliosSection />
      </div>
      <div className={heroGap}>
        <TestimonialsSection />
      </div>
      <div className={`bg-white/90 py-6 ${sectionGap}`}>
        <PositionsSection />
      </div>
      <div className={`bg-white/90 py-6 ${sectionGap}`}>
        <EligibilitySection />
      </div>
      <div className={sectionGap}>
        <ApplySection />
      </div>
    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;