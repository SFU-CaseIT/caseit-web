import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the CaseIT team with questions about the competition, participation, or sponsorship.",
};

export default function Contact() {
  return (
    <main className="short-global-background relative -mt-20 min-h-[44rem] px-4 pb-20 pt-52 text-white md:-mt-24 md:px-8 md:pb-28 md:pt-64">
      <section className="mx-auto w-full max-w-[58rem]">
        <FadeIn>
          <h1 className="page-hero-title font-din font-medium leading-[1.25]">
            Get in Touch with Our Team
          </h1>
          <p className="page-hero-description max-w-[34rem] leading-[1.4]">
            Have questions about competing, sponsoring, or attending CaseIT?
            <br />
            Send us a message and the team will get back to you within 48 hours.
          </p>
        </FadeIn>
      </section>
    </main>
  );
}
