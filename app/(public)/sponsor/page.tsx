import type { Metadata } from "next";
import NetworkDecoration from "@/components/NetworkDecoration";
import FadeIn from "@/components/animations/FadeIn";
import DrawBorderLink, { PackageIcon } from "@/components/sponsor/DrawBorderLink";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";
import SponsorshipTiers from "@/components/sponsor/SponsorshipTiers";
import { SponsorBenefits, SponsorContact, WhySponsor } from "@/components/sponsor/SponsorSections";

export const metadata: Metadata = {
  title: "Sponsor",
  description:
    "Explore opportunities to partner with CaseIT and support an international management information systems case competition.",
};

export default function SponsorPage() {
  return (
    <main className="short-global-background relative -mt-20 overflow-clip pb-[26rem] md:-mt-24 md:pb-[57.75rem]">
      {/* Opening sections sit on the pinned, scroll-scrubbed gradient (as on Home). */}
      {/* end="bottom center" keeps the white hero copy on red while it is still on screen (mobile). */}
      <StickyGradientBackground end="bottom center">
        <section
          className="relative px-4 pb-[min(53rem,95vh)] pt-48 text-white md:px-8 md:pt-[24rem]"
          data-header-theme="dark"
        >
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
                crop: { x: 0, y: 0, width: 100, height: 100 },
                left: "65rem",
                top: "-5rem",
                width: "100vw",
                rotation: -75,
                flipX: true,
                opacity: 0.85,
                mobile: { left: "12rem", top: "11rem", width: "40rem" },
              },
            ]}
          />

          <div className="relative z-10 mx-auto max-w-[45.625rem] text-center">
            <FadeIn>
              <h1 className="font-din text-[clamp(2rem,4.375vw,3.5rem)] font-medium leading-[1.29]">
                Direct Access to the Top 1% of Business Technology Undergraduates
              </h1>
              <p className="mx-auto mt-6 max-w-[37.5625rem] font-dinText text-xl leading-[1.3] md:mt-8 md:text-2xl">
                Partner with CaseIT 2027 to unlock direct recruiting access,
                including exclusive resume books, networking sessions, and judging
                panels. to 64 top-tier MIS students from 16 leading international
                business schools.
              </p>
            </FadeIn>
            <DrawBorderLink
              className="mt-12 min-h-[4.6875rem] w-full max-w-[23.5rem] px-5 md:mt-[4.8125rem]"
              drawColor="#111111"
              gradientId="sponsor-package-hero-gradient"
              href="mailto:caseit@sfu.ca?subject=CaseIT%202027%20sponsorship%20package%20request"
              icon={<PackageIcon />}
            >
              Request sponsorship package
            </DrawBorderLink>
          </div>
        </section>
      </StickyGradientBackground>

      <SponsorshipTiers />

      <div className="mt-32 md:mt-[13.5rem]">
        <WhySponsor />
      </div>

      <div className="mt-24 md:mt-[15rem]">
        <SponsorBenefits />
      </div>

      <div className="mt-24 md:mt-[11rem]">
        <SponsorContact />
      </div>
    </main>
  );
}
