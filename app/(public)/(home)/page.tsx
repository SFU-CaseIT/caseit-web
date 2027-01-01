import type { Metadata } from "next";
import ScrollGradient from "@/components/home/ScrollGradient";
import StatisticsReveal from "@/components/home/StatisticsReveal";
import Typerwriter from "@/components/home/Typerwriter";
import FadeIn from "@/components/ui/FadeIn";
import { textStyles } from "@/components/ui/typography";
import { headingGap, sectionGap } from "@/components/ui/spacing";
import WordFadeIn from "@/components/home/WordFadeIn";
import NetworkDecoration from "@/components/ui/NetworkDecoration";
import GlobalMap from "@/components/home/GlobalMap";
// import SponsorPreview from "@/components/home/SponsorPreview";
import CaseITStoryPreview from "@/components/home/CaseITStoryPreview";

const words = [ "CaseIT", "Unparalleled", "Rigorous", "Engaged"] as const;

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover CaseIT, an international management information systems case competition bringing university teams to Vancouver.",
};

export default function Home() {
  const stats = [
    { label: "competitors", count: 64 },
    { label: "teams", count: 16 },
    { label: "days", count: 6 },
    { label: "cases", count: 2 },
  ];

  return (
    <main>
      <ScrollGradient
        className="-mt-20 md:-mt-24"
        heroDecoration={
          <NetworkDecoration
            graphics={[
              {
                crop: { x: 45, y: 50, width: 55, height: 50 },
                left: "0%",
                top: "-5vh",
                width: "100vw",
                rotation: 150,
                flipX: false,
                flipY: false,
                opacity: 0.85,
                loading: "eager",
                mobile: { left: "-3rem", top: "2rem", width: "40rem" },
              },
              {
                crop: { x: 35, y: 0, width: 65, height: 45 },
                left: "55%",
                top: "50vh",
                width: "100vw",
                rotation: -30,
                flipX: false,
                flipY: false,
                opacity: 0.85,
                loading: "eager",
                mobile: { left: "-2rem", top: "calc(100svh - 13rem)", width: "38rem" },
              },
            ]}
          />
        }
        hero={
          <div className="site-container max-w-5xl">
            <Typerwriter words={words} />
            <FadeIn>
              <p className={`mx-auto mt-6 max-w-[50ch] text-center md:mt-8 ${textStyles["body-lg"]}`}>
                The World’s Premier International Management Information System
                Case Competition.
              </p>
            </FadeIn>
          </div>
        }
        transition={
          <p className={`mx-auto max-w-[50ch] ${textStyles["body-lg"]}`}>
            <WordFadeIn text="Every year, 16 university teams come to Vancouver to solve real corporate challenges at CaseIT." />
          </p>
        }
        content={
          <section
            aria-label="CaseIT at a glance"
            className={`${sectionGap} w-full text-black`}
            data-header-theme="light"
            style={{
              minHeight: "calc(100svh + 10rem)",
              backgroundImage:
                "linear-gradient(to bottom, transparent 0, white 40rem, white 100%)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "100% 100%",
            }}
          >
            <div className="site-container flex min-h-[calc(50svh+7rem)] max-w-[90rem] flex-col items-center justify-end pt-12 md:min-h-[calc(50svh+2rem)] md:pt-24">
              <FadeIn inView>
                <p className={`max-w-[50ch] text-center text-black ${textStyles["body-lg"]}`}>
                  We foster industry expertise, cultural diversity and
                  international communities through
                </p>
              </FadeIn>
              <StatisticsReveal stats={stats} />
            </div>
            <p className={`site-container ${sectionGap} text-center ${textStyles["h1"]}`}>
              <WordFadeIn inView text="CaseIT 2027 will take place February 14 to 19, 2027." />
            </p>
            <GlobalMap className={`mx-auto ${headingGap} h-auto w-full max-w-[82vw] md:max-w-[60vw]`} />
            {/* Sponsor section is temporarily disabled while we wait for sponsors. */}
            {/* <SponsorPreview /> */}
            <CaseITStoryPreview />
          </section>
        }
      />
    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;