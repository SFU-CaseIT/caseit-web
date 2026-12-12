import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Event",
};

export default function Event() {
  const details = [
    {
      title: "Dates",
      text: "February 15-19",
      icon: (
        <svg aria-hidden="true" className="h-full w-full" fill="none" viewBox="0 0 48 48">
          <path d="M10 13h28v25H10z" fill="#dc1847" />
          <path d="M10 19h28M17 9v8M31 9v8" stroke="#f4a3ba" strokeLinecap="round" strokeWidth="2.5" />
          <path d="M10 13h28v25H10z" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: "Location",
      text: "Vancouver, BC",
      icon: (
        <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="19" fill="#dc1847" />
          <circle cx="24" cy="24" r="8" fill="#181313" />
        </svg>
      ),
    },
    {
      title: "Duration",
      text: "5 days",
      extra: "23rd iteration",
      icon: (
        <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 48 48">
          <path d="m24 7 19 34H5L24 7Z" fill="#dc1847" stroke="#ff5578" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <main className="relative -mt-20 min-h-[44rem] px-4 pb-16 pt-44 text-white md:-mt-24 md:px-8 md:pb-24 md:pt-52">
      <section className="mx-auto w-full max-w-[58rem]">
        <FadeIn>
          <h1 className="page-hero-title font-din font-medium">CaseIT 2027</h1>
          <p className="page-hero-description mt-2 max-w-[28rem] leading-relaxed">
            Everything you need for competition week.
            <br />
            February 15-19, 2027.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {details.map((detail) => (
            <article
              className="flex min-h-[8.5rem] items-center gap-5 rounded-none bg-neutral-950/95 px-5 py-6 md:min-h-[8rem]"
              key={detail.title}
            >
              <div className="size-14 shrink-0 text-white">{detail.icon}</div>
              <div>
                <h2 className="font-din text-[1.125rem] font-medium">{detail.title}</h2>
                <p className="mt-1 text-[0.9375rem] text-white/85">{detail.text}</p>
                {detail.extra && (
                  <p className="mt-1 text-[0.8125rem] font-medium text-white/65">
                    {detail.extra}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
