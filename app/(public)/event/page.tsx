import type { Metadata } from "next";
import EventHero from "@/components/event/EventHero";
import FieldGuide from "@/components/event/FieldGuide";
import Schedule, { type ScheduleDay } from "@/components/event/Schedule";
import SponsorTiers from "@/components/event/SponsorTiers";
import WelcomeSection from "@/components/event/WelcomeSection";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";

export const metadata: Metadata = {
  title: "Event",
};

const EVENT_DESCRIPTION =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus mollis augue sed egestas malesuada. Pellentesque imperdiet finibus nisl bibendum venenatis. Nullam vitae iaculis elit. Nulla ut quam libero.";

/** Placeholder schedule copied from Figma (six identical "Schedule" instances, 541:820). */
const scheduleDays: ScheduleDay[] = Array.from({ length: 6 }, () => ({
  day: "Monday, 14",
  events: [
    { title: "ReadyforIT", dressCode: "[Dress code]", description: EVENT_DESCRIPTION },
    { title: "Kickoff & orientation", dressCode: "[Dress code]", description: EVENT_DESCRIPTION },
  ],
}));

export default function Event() {
  return (
    <main className="short-global-background relative -mt-20 md:-mt-24">
      {/* Opening sections sit on the pinned, scroll-scrubbed gradient (as on Home). */}
      <StickyGradientBackground className="pt-44 md:pt-[18.1875rem]">
        <EventHero />

        <div className="mt-[clamp(10rem,46vw,37.1875rem)]">
          <WelcomeSection />
        </div>
      </StickyGradientBackground>

      <section aria-labelledby="schedule-title" className="mt-16 md:mt-[7.3125rem]" data-header-theme="light">
        <h2
          className="site-container font-din text-[2.25rem] font-medium leading-none text-[#111111] md:text-[2.75rem]"
          id="schedule-title"
        >
          Schedule
        </h2>
        <div className="mt-6 md:mt-[1.8125rem]">
          <Schedule days={scheduleDays} />
        </div>
      </section>

      <section
        aria-labelledby="spirit-title"
        className="mt-20 min-h-[20rem] bg-[#f3f0f0] py-12 md:mt-[16.1875rem] md:min-h-[37.75rem] md:py-16"
        data-header-theme="light"
      >
        <h2
          className="site-container font-din text-[2rem] font-medium leading-none text-[#111111] md:text-[2.5rem]"
          id="spirit-title"
        >
          What is SpirIT?
        </h2>
      </section>

      <div className="mt-20 md:mt-[15.25rem]">
        <FieldGuide />
      </div>

      <div className="mt-24 pb-[clamp(12rem,69.2vw,55.375rem)] md:mt-[30rem]">
        <SponsorTiers />
      </div>
    </main>
  );
}
