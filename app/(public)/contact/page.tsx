import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the CaseIT team with questions about the competition, participation, or sponsorship.",
};

export default function Contact() {
  return (
    <main className="relative -mt-20 min-h-[44rem] px-4 pb-20 pt-52 text-white md:-mt-24 md:px-8 md:pb-28 md:pt-64">
      <section className="mx-auto w-full max-w-[58rem]">
        <h1 className="font-din text-[2rem] font-medium leading-[1.25] md:text-[2.5rem]">
          Get in Touch with Our Team
        </h1>
        <p className="mt-4 max-w-[34rem] text-[1rem] leading-[1.4] md:text-[1.125rem]">
          Have questions about competing, sponsoring, or attending CaseIT?
          <br />
          Send us a message and the team will get back to you within 48 hours.
        </p>
      </section>
    </main>
  );
}
