import { Metadata } from "next";
import Image from "next/image";
import NetworkDecoration from "@/components/ui/NetworkDecoration";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import AboutIntro, { MissionVision } from "@/components/about/AboutIntro";
// import AboutSponsors from "@/components/about/AboutSponsors";
import AboutTimeline from "@/components/about/AboutTimeline";
import CaseitGlobe from "@/components/about/CaseitGlobe";
import { GlobalCommunityProvider } from "@/components/about/GlobalCommunityContext";
import GlobalCommunityFilter from "@/components/about/GlobalCommunityFilter";
import PinnedHero from "@/components/layout/PinnedHero";
import dynamic from "next/dynamic";

const HireOurTeam = dynamic(() => import("@/components/about/HireOurTeam"), {
  loading: () => <div className="min-h-[24rem]" />,
});
const MediaGallery = dynamic(() => import("@/components/about/MediaGallery"), {
  loading: () => <div className="min-h-[16rem]" />,
});
const OrganizingCommittee = dynamic(() => import("@/components/about/OrganizingCommittee"), {
  loading: () => <div className="min-h-[24rem]" />,
});
import { contentGap, headingGap, heroGap, pageBottomGap, sectionGap } from "@/components/ui/spacing";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about CaseIT, its mission, and the international management information systems case competition it organizes.",
};

/** 1092px column at 1280 (Figma x=91..1183), used by Timeline and Past Winners. */
const column = "mx-auto w-[calc(100%-3rem)] max-w-[68.25rem]";

const winners: { year: number; name: string; description: string; photo?: string }[] = [
  {
    year: 2026,
    name: "Emory University (Goizueta Business School)",
    photo: "/imgs/about/winner-2026.webp",
    description: "Emory’s Goizueta Business School, ranked among the top 20 business schools in North America, won CaseIT 2026 ahead of Asia’s #1-ranked University of Hong Kong and Universidad Panamericana.",
  },
  {
    year: 2025,
    name: "University of Manchester (Alliance Manchester Business School)",
    photo: "/imgs/about/winner-2025.webp",
    description: "Alliance Manchester Business School, consistently ranked among the top 10 business schools in the UK and top 30 globally, won its second CaseIT title, ten years after its first in 2015.",
  },
  {
    year: 2024,
    name: "HEC Montréal",
    description: "HEC Montréal, an elite triple-accredited (AACSB, EQUIS, AMBA) business institution and one of Canada's top business schools, won CaseIT 2024, ahead of the University of Washington and Ivey Business School.",
  },
];

export default function About() {
  return (
    <main className={`relative -mt-20 overflow-clip md:-mt-24 ${pageBottomGap}`}>
      <PinnedHero sceneHeightClass="min-h-[150vh]">
        <AboutIntro />
      </PinnedHero>
      <MissionVision />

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
        className={`relative z-10 mx-auto ${heroGap} w-[calc(100%-3rem)] max-w-[81.9rem] text-black`}
        data-header-theme="light"
      >
        <SectionHeading className="md:pl-1.5" id="timeline-title">
          Timeline
        </SectionHeading>
        <AboutTimeline />
      </section>

      <section
        aria-labelledby="past-winners-title"
        className={`relative z-10 text-black ${sectionGap} ${column}`}
        data-header-theme="light"
      >
        <SectionHeading id="past-winners-title">Past Winners</SectionHeading>

        <ul className={`${headingGap} grid ${contentGap} sm:grid-cols-2 lg:grid-cols-3 lg:gap-9`}>
          {winners.map((winner) => (
            <li className="rounded-lg border border-black p-6" key={winner.year}>
              <span className="font-din text-2xl font-medium text-redDark">{winner.year}</span>
              <h3 className="mt-3 font-din text-2xl font-medium leading-tight">{winner.name}</h3>
              {winner.photo && (
                <div className="relative mt-4 aspect-[1200/815] overflow-hidden rounded">
                  <Image alt={`${winner.name}, CaseIT ${winner.year} winners`} className="object-cover" fill sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" src={winner.photo} />
                </div>
              )}
              <p className="mt-4 font-dinText text-lg leading-[1.4] text-ink-soft">
                {winner.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="global-community-title"
        className={`relative z-10 bg-ink text-white ${sectionGap}`}
        data-header-theme="dark"
      >
        <GlobalCommunityProvider>
        <div className={`${column} relative py-16 xl:aspect-[1280/1054] xl:w-full xl:max-w-[80rem] xl:py-0`}>
          <FadeIn className="relative z-20 xl:absolute xl:left-[8.83%] xl:top-[9.3%]" inView>
            <div className="max-w-[23rem]">
              <SectionHeading fade={false} id="global-community-title" variant="h1">
                A proven global community
              </SectionHeading>
              <p className={`${headingGap} font-dinText text-xl leading-[1.3]`}>
                Over 40 world-class institutions have stepped onto the CaseIT
                stage.
              </p>
              <GlobalCommunityFilter />
            </div>
          </FadeIn>

          <div className="pointer-events-none relative mx-auto mt-20 w-[min(80vw,30rem)] xl:absolute xl:left-1/2 xl:top-[39%] xl:mt-0 xl:w-[37.8%] xl:max-w-[30rem] xl:-translate-x-1/2">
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
        className={`relative z-10 mx-auto ${sectionGap} w-[calc(100%-3rem)] max-w-[65rem] text-black`}
        data-header-theme="light"
      >
        <SectionHeading center id="media-gallery-title">
          Media Gallery
        </SectionHeading>
        <MediaGallery />
      </section>

      <section
        aria-labelledby="committee-title"
        className={`relative z-10 mx-auto ${sectionGap} w-[calc(100%-3rem)] max-w-[65.34375rem] text-black`}
        data-header-theme="light"
      >
        <SectionHeading center id="committee-title">
          Meet the 2027 Organizing Committee
        </SectionHeading>
        <OrganizingCommittee />
      </section>

      <section
        aria-labelledby="hire-title"
        className={`relative z-10 mx-auto ${sectionGap} w-[calc(100%-3rem)] max-w-[55.75rem] text-black`}
        data-header-theme="light"
      >
        <SectionHeading center id="hire-title">
          Hire Our Team
        </SectionHeading>
        <HireOurTeam />
      </section>
      {/* Sponsor section is temporarily disabled while we wait for sponsors. */}
      {/*
      <section
        aria-labelledby="sponsors-title"
        className={`relative z-10 mx-auto ${sectionGap} w-[calc(100%-3rem)] max-w-[64.0625rem] text-black`}
        data-header-theme="light"
      >
        <SectionHeading center id="sponsors-title">
          Sponsors
        </SectionHeading>
        <AboutSponsors />
      </section>
      */}



    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;