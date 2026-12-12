import type { Metadata } from "next";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "Event",
};

type EventDetail = {
  title: string;
  text: string;
  extra?: string;
  icon: React.ReactNode;
};

export default function Event() {
  const details: EventDetail[] = [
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
      text: "23rd",
      icon: (
        <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 48 48">
          <path d="m24 7 19 34H5L24 7Z" fill="#dc1847" stroke="#ff5578" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <main className="short-global-background relative -mt-20 min-h-[44rem] px-4 pb-16 pt-44 md:-mt-24 md:px-8 md:pb-24 md:pt-52">
      <section className="site-container text-white">
        <FadeIn>
          <h1 className="page-hero-title font-din font-medium">CaseIT 2027</h1>
          <p className="page-hero-description max-w-[28rem] leading-relaxed">
            Everything you need for competition week.
            <br />
            February 15-19, 2027.
          </p>
        </FadeIn>

        <div className="mt-12 grid aspect-[6.5] grid-cols-3 gap-4">
          {details.map((detail) => (
            <FadeIn key={detail.title}>
              <article className="flex aspect-[2] items-center justify-center gap-[clamp(1rem,2vw,2rem)] rounded-none bg-neutral-950/95 px-[clamp(1rem,2.5vw,2.5rem)] py-6">
                <div className="size-[clamp(3.5rem,5vw,5rem)] shrink-0 text-white">
                  {detail.icon}
                </div>
                <div className="text-left">
                  <h2 className="page-hero-title m-0 font-din font-medium leading-none">
                    {detail.title}
                  </h2>
                  <p className="page-hero-description mt-2 leading-none text-white/85">
                    {detail.text}
                  </p>
                  {detail.extra && (
                    <p className="page-hero-description mt-2 leading-none text-white/65">
                      {detail.extra}
                    </p>
                  )}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section
        aria-label="CaseIT 2027 welcome messages"
        className="relative left-1/2 mt-[clamp(20rem,42vh,32rem)] aspect-[1.4] w-screen -translate-x-1/2 bg-greyDark py-[clamp(3rem,7vw,8rem)] text-black"
        data-header-theme="light"
      >
        <div className="site-container grid aspect-[1.6] grid-rows-2 content-center gap-[clamp(0.75rem,2vw,2rem)]">
          <article className="grid aspect-[3.2] w-full grid-cols-[0.82fr_1.8fr] items-center gap-[clamp(1.5rem,4vw,4rem)] bg-white p-[clamp(1.5rem,4vw,4rem)]">
            <div
              aria-label="Placeholder chair portrait"
              className="aspect-square w-full rounded-full bg-neutral-300"
              role="img"
            />
            <div>
              <h2 className="page-hero-title font-din font-medium leading-tight">
                Welcome from the chair
              </h2>
              <p className="page-hero-description leading-[1.35] text-black/75">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Nullam felis libero, malesuada sed imperdiet et, vulputate in
                metus. Etiam eu nunc euismod, fermentum turpis eget.&rdquo;
              </p>
              <p className="mt-4 text-base font-medium text-black/60">
                Ananya Singh
              </p>
            </div>
          </article>

          <article className="grid aspect-[3.2] w-full grid-cols-[0.82fr_1.8fr] items-center gap-[clamp(1.5rem,4vw,4rem)] bg-white p-[clamp(1.5rem,4vw,4rem)]">
            <div
              aria-label="Placeholder organizing committee image"
              className="aspect-[1.6] w-full bg-neutral-400"
              role="img"
            />
            <div>
              <h2 className="page-hero-title font-din font-medium leading-tight">
                Welcome from Team Hosts
              </h2>
              <p className="page-hero-description leading-[1.35] text-black/75">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Pellentesque mollis augue sed est egestas malesuada.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
