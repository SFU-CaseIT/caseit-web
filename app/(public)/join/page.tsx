import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import {
  ApplySection,
  EligibilitySection,
  PortfoliosSection,
  PositionsSection,
  TestimonialsSection,
  joinContainer,
} from "@/components/join/JoinSections";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";

export const metadata: Metadata = {
  title: "Join the Team",
  description:
    "Learn about joining the CaseIT team and helping organize an international university case competition.",
};

export default function JoinPage() {
  return (
    <main className="short-global-background relative -mt-20 pb-40 md:-mt-24 md:pb-[25rem]">
      {/* Opening sections sit on the pinned, scroll-scrubbed gradient (as on Home). */}
      <StickyGradientBackground className="pt-52 md:pt-[18.1875rem]">
        <section className={`${joinContainer} text-white`}>
          <FadeIn>
            <h1 className="max-w-[51.625rem] font-din text-[clamp(1.75rem,3.75vw,3rem)] font-medium leading-[1.5]">
              Show Your Skills Early and Lead Beyond the Classroom
            </h1>
            <p className="page-hero-description max-w-[46.375rem] leading-[1.3]">
              CaseIT is completely planned and run by Simon Fraser University
              undergraduates and faculty. Show your skills early and tackle
              challenges far beyond regular classes by managing budgets, leading
              teams, coordinating international logistics, and connecting with
              global sponsors before graduation.
            </p>
          </FadeIn>
        </section>

        <div className="mt-64 md:mt-[35rem]">
          <PortfoliosSection />
        </div>
      </StickyGradientBackground>
      <div className="mt-28 md:mt-[11.8125rem]">
        <TestimonialsSection />
      </div>
      <div className="mt-20 md:mt-[6.375rem]">
        <PositionsSection />
      </div>
      <div className="mt-28 md:mt-[11.8125rem]">
        <EligibilitySection />
      </div>
      <div className="mt-24 md:mt-[9.25rem]">
        <ApplySection />
      </div>
    </main>
  );
}
