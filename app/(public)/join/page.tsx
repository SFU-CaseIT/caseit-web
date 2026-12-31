import type { Metadata } from "next";
import PinnedHero from "@/components/layout/PinnedHero";
import PageHero from "@/components/layout/PageHero";
import { sectionGap } from "@/components/ui/spacing";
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
    <main className="relative -mt-20 pb-40 md:-mt-24 md:pb-[25rem]">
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
      <div className={sectionGap.default}>
        <TestimonialsSection />
      </div>
      <div className="mt-20 bg-white/90 py-6 md:mt-[6.375rem]">
        <PositionsSection />
      </div>
      <div className={`bg-white/90 py-6 ${sectionGap.default}`}>
        <EligibilitySection />
      </div>
      <div className="mt-24 md:mt-[9.25rem]">
        <ApplySection />
      </div>
    </main>
  );
}
