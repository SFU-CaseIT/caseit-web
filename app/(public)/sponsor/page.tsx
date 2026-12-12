import type { Metadata } from "next";
import Link from "next/link";
import NetworkDecoration from "@/components/NetworkDecoration";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Sponsor",
  description:
    "Explore opportunities to partner with CaseIT and support an international management information systems case competition.",
};

export default function SponsorPlaceholder() {
  return (
    <main className="short-global-background relative -mt-20 min-h-[46rem] overflow-hidden px-4 pb-20 pt-48 text-white md:-mt-24 md:px-8 md:pb-28 md:pt-64">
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

      <section className="relative z-10 mx-auto max-w-[54rem] text-center">
        <FadeIn>
          <h1 className="page-hero-title font-din font-medium leading-[1.3]">
            Direct Access to the Top 1% of Business
            <br />
            Technology Undergraduates
          </h1>
          <p className="page-hero-description mx-auto max-w-[40rem] leading-[1.4] text-white/85">
            Partner with CaseIT 2027 to unlock direct recruiting access, including
            exclusive reading breaks, networking sessions, and judging panels, to
            64 top-tier MIS students from 16 leading international business
            schools.
          </p>
        </FadeIn>
        <Link
          className="admin-button mt-8 inline-flex min-h-11 items-center justify-center rounded-md border border-white/70 px-6 py-2 text-[0.875rem] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          href="/"
        >
          Request sponsorship package
        </Link>
      </section>
    </main>
  );
}
