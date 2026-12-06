import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compete",
  description:
    "Learn how university teams can take part in CaseIT, an international management information systems case competition in Vancouver.",
};

export default function CompetePlaceholder() {
  return (
    <main className="relative -mt-20 min-h-[44rem] px-4 pb-20 pt-44 text-white md:-mt-24 md:px-8 md:pb-28 md:pt-52">
      <section className="mx-auto w-full max-w-[58rem]">
        <h1 className="max-w-[40rem] font-din text-[2rem] font-medium leading-[1.25] md:text-[2.5rem]">
          Prove Your Business Case Strategy Against
          <br className="hidden md:block" /> the Best in the World
        </h1>
        <p className="mt-3 max-w-[34rem] text-[1rem] leading-relaxed md:text-[1.125rem]">
          A rigorous test of technical analysis, financial modeling, and executive
          presentation under strict time limits.
        </p>
      </section>
    </main>
  );
}
