import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join the Team",
  description:
    "Learn about joining the CaseIT team and helping organize an international university case competition.",
};

export default function JoinPlaceholder() {
  return (
    <main className="relative -mt-20 min-h-[44rem] px-4 pb-20 pt-52 text-white md:-mt-24 md:px-8 md:pb-28 md:pt-64">
      <section className="mx-auto w-full max-w-[58rem]">
        <h1 className="max-w-[42rem] font-din text-[2rem] font-medium leading-[1.25] md:text-[2.5rem]">
          Show Your Skills Early and Lead Beyond the Classroom
        </h1>
        <p className="mt-5 max-w-[34rem] text-[1rem] leading-[1.4] md:text-[1.125rem]">
          CaseIT is completely planned and run by Simon Fraser University
          undergraduates and faculty. Show your skills early and tackle
          challenges far beyond regular classes by managing budgets, leading
          teams, coordinating international delegates, and connecting with
          global sponsors before graduation.
        </p>
      </section>
    </main>
  );
}
