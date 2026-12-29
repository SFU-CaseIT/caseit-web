import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import PinnedHero from "@/components/layout/PinnedHero";
import ContactFAQ from "@/components/contact/ContactFAQ";
import ContactForm from "@/components/contact/ContactForm";
import QuickInfoCard from "@/components/contact/QuickInfoCard";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the CaseIT team with questions about the competition, participation, or sponsorship.",
};

export default function Contact() {
  return (
    <main className="relative -mt-20 pb-[26rem] md:-mt-24 md:pb-[62rem]">
      {/* Hero — Figma 442:2456 / 442:2457 */}
      <PinnedHero>
        <section className="site-container max-w-[68.25rem] py-24 text-white">
          <FadeIn>
            <h1 className="page-hero-title">
              Get in Touch with Our Team
            </h1>
            <p className="page-hero-description max-w-[46.5rem]">
              Have questions about competing, sponsoring, or attending CaseIT?
              <br />
              Send us a message and the team will get back to you within 48 hours.
            </p>
          </FadeIn>
        </section>
      </PinnedHero>

      {/* Quick Info + Send a Message — Figma 442:2610 / 442:2597 */}
      <div className="site-container grid max-w-[68.25rem] gap-6 lg:grid-cols-[452fr_637fr] lg:gap-[2.5625rem]">
        <QuickInfoCard />
        <ContactForm />
      </div>

      {/* FAQ — Figma 442:2622 / 505:4005 */}
      <div className="site-container mt-24 max-w-[68.25rem] md:mt-[9.75rem]">
        <ContactFAQ />
      </div>
    </main>
  );
}
