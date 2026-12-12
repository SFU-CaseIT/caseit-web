import { Metadata } from "next";
import NetworkDecoration from "@/components/NetworkDecoration";
import FadeIn from "@/components/animations/FadeIn";
import GlobalCommunityFilter from "@/components/about/GlobalCommunityFilter";
import MediaGallery from "@/components/about/MediaGallery";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about CaseIT, its mission, and the international management information systems case competition it organizes.",
};

const timeline = Array.from({ length: 10 }, (_, index) => {
  const year = 2004 + index;

  return {
    year,
    description:
      year === 2004
        ? "Beginning of CaseIT as an undergraduate MIS-oriented business case competition exclusively for Simon Fraser University students."
        : "CaseIT milestone details coming soon.",
  };
});

export default function About() {
  return (
    <main
      className="short-global-background relative -mt-20 min-h-[48rem] overflow-hidden pb-[6rem] pt-[13rem] md:-mt-24 md:pb-[8rem] md:pt-[17rem]"
    >
      <NetworkDecoration
        graphics={[
          {
            crop: { x: 50, y: 20, width: 40, height: 80 },
            left: "-10rem",
            top: "0rem",
            width: "100vw",
            rotation: 60,
            mobile: {
              left: "-14rem",
              top: "10rem",
              width: "34rem",
            },
            opacity: 0.85,
            loading: "eager",
          },
        ]}
      />

      <div
        className="relative z-10 mx-auto w-[calc(100%-3rem)] max-w-[68rem]"
      >
        <div className="ml-auto w-full max-w-[34rem] md:mr-[9rem]">
          <div className="text-white" data-header-theme="dark">
            <FadeIn>
              <h1 className="page-hero-title font-din font-medium leading-tight">
                About
              </h1>

              <div className="page-hero-description space-y-[1.25rem] leading-[1.35]">
                <p>
                  CaseIT is the world&apos;s premier international undergraduate
                  management information systems (MIS) case competition.
                </p>
                <p>
                  The brightest business students from across the globe converge
                  in Vancouver, BC, to put their skills to the test in this
                  week-long event.
                </p>
                <p>
                  With opportunities to network, explore, and learn, we promise
                  that your CaseIT experience is one that you will never forget.
                </p>
              </div>
            </FadeIn>
          </div>

          <div data-header-theme="light">
            <FadeIn className="mt-32 text-black md:mt-48" inView>
              <h2 className="page-hero-title font-din font-medium leading-tight">
                Mission &amp; Vision
              </h2>
              <p className="page-hero-description leading-[1.35]">
                As a premier undergraduate Management Information Systems (MIS)
                case competition, CaseIT challenges the world&apos;s sharpest
                undergraduate minds to solve real enterprise technology crises
                under rigorous, zero-connectivity conditions.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      <section
        className="relative z-10 site-container mt-32 pb-24 text-black md:mt-48 md:pb-40"
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className="page-section-title font-din font-medium leading-none">
            Timeline
          </h2>
        </FadeIn>

        <div
          aria-label="CaseIT timeline from 2004 to 2013"
          className="timeline-viewport mt-12 overflow-x-auto pb-6"
          tabIndex={0}
        >
          <div
            className="timeline-track grid min-w-max grid-rows-[auto_1.5rem_auto] gap-x-6 pb-2"
            style={{
              gridTemplateColumns: `repeat(${timeline.length}, 14rem)`,
            }}
          >
            <div
              aria-hidden="true"
              className="z-0 row-start-2 h-px self-center bg-black/50"
              style={{ gridColumn: `1 / ${timeline.length + 1}` }}
            />
            {timeline.map((milestone, index) => (
              <div
                className="contents"
                key={milestone.year}
              >
                {index % 2 === 0 ? (
                  <article
                    className="self-end rounded-lg bg-black/80 p-4 text-white backdrop-blur-sm"
                    style={{ gridColumn: index + 1, gridRow: 1 }}
                  >
                    <h3 className="page-card-title font-din font-medium">
                      {milestone.year}
                    </h3>
                    <p className="page-card-description leading-relaxed text-white/85">
                      {milestone.description}
                    </p>
                  </article>
                ) : null}
                <div
                  className="relative z-10 row-start-2 flex items-center justify-center"
                  style={{ gridColumn: index + 1 }}
                >
                  <span className="size-3 rounded-full border-2 border-white bg-redDark" />
                </div>
                {index % 2 === 1 ? (
                  <article
                    className="self-start rounded-lg bg-black/80 p-4 text-white backdrop-blur-sm"
                    style={{ gridColumn: index + 1, gridRow: 3 }}
                  >
                    <h3 className="page-card-title font-din font-medium">
                      {milestone.year}
                    </h3>
                    <p className="page-card-description leading-relaxed text-white/85">
                      {milestone.description}
                    </p>
                  </article>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative z-10 site-container pb-24 text-black md:pb-40"
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className="page-section-title font-din font-medium leading-none">
            Past Winners
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[2024, 2023, 2022].map((year) => (
            <article
              className="aspect-[1.3] rounded-lg border border-black/30 bg-white/35 p-6 backdrop-blur-sm"
              key={year}
            >
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-redDark font-din text-white page-card-title">
                {year}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="global-community-title"
        className="relative left-1/2 w-screen -translate-x-1/2 pb-24 md:pb-40"
        data-header-theme="dark"
      >
        <div className="relative aspect-[1.2] overflow-hidden bg-black text-white">
          <div className="site-container relative z-10 h-full p-8 md:p-16">
            <FadeIn inView>
              <div className="max-w-[28rem]">
                <h2
                  className="page-hero-title font-din font-medium leading-tight"
                  id="global-community-title"
                >
                  A proven global community
                </h2>
                <p className="page-hero-description leading-[1.35] text-white/85">
                  Over 40 world-class institutions have stepped onto the CaseIT
                  stage.
                </p>
                <GlobalCommunityFilter />
              </div>
            </FadeIn>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div
                aria-label="Placeholder visualization of CaseIT's global university community"
                className="relative aspect-square w-[38.4615vw] rounded-full bg-white"
                role="img"
              >
                <span className="absolute left-[72%] top-1/2 h-px w-28 bg-white" />
                <span className="page-hero-description absolute left-[calc(72%+7rem)] top-1/2 m-0 -translate-y-1/2 whitespace-nowrap rounded-sm bg-redDark px-5 py-3 font-medium">
                  Simon Fraser University
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="site-container pb-24 text-black md:pb-40"
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className="page-section-title text-center font-din font-medium leading-none">
            Media Gallery
          </h2>
        </FadeIn>

        <MediaGallery />
      </section>
    </main>
  );
}
