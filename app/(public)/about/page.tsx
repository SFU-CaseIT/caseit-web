import { Metadata } from "next";
import NetworkDecoration from "@/components/NetworkDecoration";
import FadeIn from "@/components/animations/FadeIn";
import AboutIntro from "@/components/about/AboutIntro";
import AboutSponsors from "@/components/about/AboutSponsors";
import AboutTimeline from "@/components/about/AboutTimeline";
import CaseitGlobe from "@/components/about/CaseitGlobe";
import { GlobalCommunityProvider } from "@/components/about/GlobalCommunityContext";
import GlobalCommunityFilter from "@/components/about/GlobalCommunityFilter";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";
import HireOurTeam from "@/components/about/HireOurTeam";
import MediaGallery from "@/components/about/MediaGallery";
import OrganizingCommittee from "@/components/about/OrganizingCommittee";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about CaseIT, its mission, and the international management information systems case competition it organizes.",
};

/** Figma "Desktop/display/lg": DIN Cond Medium 56px at 1280. */
const sectionTitle =
  "font-din text-[clamp(2.25rem,4.375vw,3.5rem)] font-medium leading-[1.29]";

/** 1092px column at 1280 (Figma x=91..1183), used by Timeline and Past Winners. */
const column = "mx-auto w-[calc(100%-3rem)] max-w-[68.25rem]";

export default function About() {
  return (
    <main className="short-global-background relative -mt-20 overflow-clip pb-[22rem] md:-mt-24 md:pb-[51.625rem]">
      {/* Hero + Mission & Vision sit on the pinned, scroll-scrubbed gradient (as on Home). */}
      {/* end="bottom center": the hero copy is white; on short (mobile) intros a full
          scrub would reach rose while it is still on screen. */}
      <StickyGradientBackground className="pt-[13rem] md:pt-[21.8125rem]" end="bottom center">
        <AboutIntro />
      </StickyGradientBackground>

      {/* After the gradient in DOM order so it paints above it; still positioned against <main>. */}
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

      <section
        aria-labelledby="timeline-title"
        className={`relative z-10 mt-32 text-black md:mt-[21rem] ${column}`}
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className={`${sectionTitle} md:pl-1.5`} id="timeline-title">
            Timeline
          </h2>
        </FadeIn>
        <AboutTimeline />
      </section>

      <section
        aria-labelledby="past-winners-title"
        className={`relative z-10 mt-20 text-black md:mt-[12.5rem] ${column}`}
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className={sectionTitle} id="past-winners-title">
            Past Winners
          </h2>
        </FadeIn>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-[3.75rem] lg:grid-cols-3 lg:gap-9">
          {[2024, 2023, 2022].map((year) => (
            <li
              className="relative aspect-[340/260] rounded-2xl border border-black"
              key={year}
            >
              <span className="absolute left-3 top-[0.5625rem] inline-flex size-20 items-center justify-center rounded-full bg-redDark font-din text-2xl font-medium text-white">
                {year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="global-community-title"
        className="relative z-10 mt-20 bg-[#111111] text-white md:mt-[13rem]"
        data-header-theme="dark"
      >
        <GlobalCommunityProvider>
        <div className={`${column} relative py-16 md:aspect-[1280/1054] md:w-full md:max-w-none md:py-0`}>
          <FadeIn className="relative z-20 md:absolute md:left-[8.83%] md:top-[9.3%]" inView>
            <div className="max-w-[23rem]">
              <h2
                className="font-din text-[2.5rem] font-medium leading-[1.3]"
                id="global-community-title"
              >
                A proven global community
              </h2>
              <p className="mt-6 font-dinText text-xl leading-[1.3]">
                Over 40 world-class institutions have stepped onto the CaseIT
                stage.
              </p>
              <GlobalCommunityFilter />
            </div>
          </FadeIn>

          <div className="pointer-events-none relative mx-auto mt-12 w-[min(80vw,30.25rem)] md:absolute md:left-1/2 md:top-[32.9%] md:mt-0 md:w-[37.8%] md:-translate-x-1/2">
            <CaseitGlobe
              label={
                <span className="block whitespace-nowrap rounded-lg bg-[var(--caseit-red)] px-5 py-2 font-din text-xl font-medium leading-[1.3] text-white">
                  Simon Fraser University
                </span>
              }
            />
          </div>
        </div>
        </GlobalCommunityProvider>
      </section>

      <section
        aria-labelledby="media-gallery-title"
        className="relative z-10 mx-auto mt-20 w-[calc(100%-3rem)] max-w-[65rem] text-black md:mt-[15rem]"
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className={`${sectionTitle} text-center`} id="media-gallery-title">
            Media Gallery
          </h2>
        </FadeIn>
        <MediaGallery />
      </section>

      <section
        aria-labelledby="committee-title"
        className="relative z-10 mx-auto mt-24 w-[calc(100%-3rem)] max-w-[65.34375rem] text-black md:mt-[17.8rem]"
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className={`${sectionTitle} text-center`} id="committee-title">
            Meet the 2027 Organizing Committee
          </h2>
        </FadeIn>
        <OrganizingCommittee />
      </section>

      <section
        aria-labelledby="hire-title"
        className="relative z-10 mx-auto mt-24 w-[calc(100%-3rem)] max-w-[55.75rem] text-black md:mt-[17.5rem]"
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className={`${sectionTitle} text-center`} id="hire-title">
            Hire Our Team
          </h2>
        </FadeIn>
        <HireOurTeam />
      </section>

      <section
        aria-labelledby="sponsors-title"
        className="relative z-10 mx-auto mt-24 w-[calc(100%-3rem)] max-w-[64.0625rem] text-black md:mt-[23rem]"
        data-header-theme="light"
      >
        <FadeIn inView>
          <h2 className={`${sectionTitle} text-center`} id="sponsors-title">
            Sponsors
          </h2>
        </FadeIn>
        <AboutSponsors />
      </section>
    </main>
  );
}
