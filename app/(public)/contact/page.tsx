import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";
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
    <main className="short-global-background relative -mt-20 pb-[26rem] md:-mt-24 md:pb-[62rem]">
      {/* Hero — Figma 442:2456 / 442:2457 */}
      <section className="site-container max-w-[68.25rem] pt-44 text-white md:pt-56">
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
      <div className="site-container mt-16 grid max-w-[68.25rem] gap-6 md:mt-24 lg:grid-cols-[452fr_637fr] lg:gap-[2.5625rem]">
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
