import type { Metadata } from "next";
import dynamic from "next/dynamic";
import NetworkDecoration from "@/components/ui/NetworkDecoration";
import FadeIn from "@/components/ui/FadeIn";
import PinnedHero from "@/components/layout/PinnedHero";
import CtaLink from "@/components/ui/CtaLink";
import { SponsorBenefits, SponsorContact, WhySponsor } from "@/components/sponsor/SponsorSections";
import { heroGap, pageBottomGap, sectionGap } from "@/components/ui/spacing";

const SponsorshipTiers = dynamic(() => import("@/components/sponsor/SponsorshipTiers"), {
  loading: () => <div className="min-h-[40rem]" />,
});

export const metadata: Metadata = {
  title: "Sponsor",
  description:
    "Explore opportunities to partner with CaseIT and support an international management information systems case competition.",
};

export default function SponsorPage() {
  return (
    <main className={`relative -mt-20 overflow-clip md:-mt-24 ${pageBottomGap}`}>
      <PinnedHero>
        <section
          className="relative flex min-h-svh items-center justify-center px-4 py-24 text-white md:px-8 md:py-28"
          data-header-theme="dark"
        >
          <div className="relative z-10 mx-auto max-w-[45.625rem] text-center">
            <FadeIn>
              <h1 className="page-hero-title">
                Direct Access to the Top 1% of Business Technology Undergraduates
              </h1>
              <p className="page-hero-description mx-auto max-w-[37.5625rem]">
                Partner with CaseIT 2027 to unlock direct recruiting access,
                including exclusive resume books, networking sessions, and judging
                panels. to 64 top-tier MIS students from 16 leading international
                business schools.
              </p>
            </FadeIn>
            <CtaLink
              className="mt-12 min-h-[4.6875rem] w-full max-w-[23.5rem] md:mt-[4.8125rem]"
              color="accent"
              href="mailto:caseit@sfu.ca?subject=CaseIT%202027%20sponsorship%20package%20request"
            >
              Request sponsorship package
            </CtaLink>
          </div>
        </section>
      </PinnedHero>

      {/* Outside PinnedHero so the artwork scrolls with the page instead of sticking to the viewport. */}
      <NetworkDecoration
        graphics={[
          {
            crop: { x: 45, y: 0, width: 50, height: 100 },
            left: "-18rem",
            top: "-10rem",
            width: "100vw",
            rotation: 80,
            opacity: 0.85,
            mobile: { left: "-27rem", top: "8rem", width: "40rem" },
          },
          {
            crop: { x: 0, y: 0, width: 40, height: 100 },
            left: "80rem",
            top: "-5rem",
            width: "100vw",
            rotation: -75,
            flipX: true,
            opacity: 0.85,
            mobile: { left: "12rem", top: "11rem", width: "40rem" },
          },
        ]}
      />

      <SponsorshipTiers />

      <div className={heroGap}>
        <WhySponsor />
      </div>

      <div className={sectionGap}>
        <SponsorBenefits />
      </div>

      <div className={sectionGap}>
        <SponsorContact />
      </div>
    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;