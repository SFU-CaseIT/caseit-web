import type { Metadata } from "next";
import PinnedHero from "@/components/layout/PinnedHero";
import PageHero from "@/components/layout/PageHero";
import ContactFAQ from "@/components/contact/ContactFAQ";
import ContactForm from "@/components/contact/ContactForm";
import QuickInfoCard from "@/components/contact/QuickInfoCard";
import { heroGap, pageBottomGap } from "@/components/ui/spacing";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the CaseIT team with questions about the competition, participation, or sponsorship.",
};

export default function Contact() {
  return (
    <main className={`relative -mt-20 md:-mt-24 ${pageBottomGap}`}>
      {/* Hero — Figma 442:2456 / 442:2457 */}
      <PinnedHero>
        <PageHero
          description={
            <>
              Have questions about competing, sponsoring, or attending CaseIT?
              <br />
              Send us a message and the team will get back to you within 48 hours.
            </>
          }
          descriptionClassName="max-w-[46.5rem]"
          title="Get in Touch with Our Team"
        />
      </PinnedHero>

      {/* Quick Info + Send a Message — Figma 442:2610 / 442:2597 */}
      <div className="site-container grid max-w-[68.25rem] gap-6 lg:grid-cols-[452fr_637fr] lg:gap-[2.5625rem]">
        <QuickInfoCard />
        <ContactForm />
      </div>

      {/* FAQ — Figma 442:2622 / 505:4005 */}
      <div className={`site-container max-w-[68.25rem] ${heroGap}`}>
        <ContactFAQ />
      </div>
    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;