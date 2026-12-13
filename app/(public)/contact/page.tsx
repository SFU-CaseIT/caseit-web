import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
import ContactFAQ from "@/components/contact/ContactFAQ";
import ContactForm from "@/components/contact/ContactForm";
import QuickInfoCard from "@/components/contact/QuickInfoCard";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the CaseIT team with questions about the competition, participation, or sponsorship.",
};

export default function Contact() {
  return (
    <main className="short-global-background relative -mt-20 pb-[26rem] md:-mt-24 md:pb-[62rem]">
      {/* Opening sections sit on the pinned, scroll-scrubbed gradient (as on Home). */}
      <StickyGradientBackground className="pt-52 md:pt-[18.1875rem]">
        {/* Hero — Figma 442:2456 / 442:2457 */}
        <section className="site-container text-white md:px-6">
          <FadeIn>
            <h1 className="page-hero-title font-din font-medium leading-[1.25]">
              Get in Touch with Our Team
            </h1>
            <p className="page-hero-description max-w-[46.5rem] leading-[1.3]">
              Have questions about competing, sponsoring, or attending CaseIT?
              <br />
              Send us a message and the team will get back to you within 48 hours.
            </p>
          </FadeIn>
        </section>

        {/* Quick Info + Send a Message — Figma 442:2610 / 442:2597 */}
        <div className="site-container mt-40 grid gap-6 md:mt-[41rem] lg:grid-cols-[452fr_637fr] lg:gap-[2.5625rem]">
          <QuickInfoCard />
          <ContactForm />
        </div>
      </StickyGradientBackground>

      {/* FAQ — Figma 442:2622 / 505:4005 */}
      <div className="site-container mt-24 md:mt-[9.75rem] md:px-6">
        <ContactFAQ />
      </div>
    </main>
  );
}
