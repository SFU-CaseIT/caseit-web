import type { Metadata } from "next";
import EventHero from "@/components/event/EventHero";
import FieldGuide from "@/components/event/FieldGuide";
import Schedule, { type ScheduleDay } from "@/components/event/Schedule";
import WelcomeSection from "@/components/event/WelcomeSection";
import StickyGradientBackground from "@/components/layout/StickyGradientBackground";

export const metadata: Metadata = {
  title: "Event",
};

const scheduleDays: ScheduleDay[] = [
  { day: "Sunday, February 14", events: [{ title: "Welcome and orientation", description: "An opportunity for teams to meet and get ready for the week." }] },
  { day: "Monday, February 15", events: [{ title: "Team connections", description: "Time to connect with fellow competitors and the CaseIT community." }] },
  { day: "Tuesday, February 16", events: [{ title: "Case preparation", description: "Teams explore business and technology challenges together." }] },
  { day: "Wednesday, February 17", events: [{ title: "Case presentations", description: "Teams share their ideas and approaches to case challenges." }] },
  { day: "Thursday, February 18", events: [{ title: "Community and networking", description: "Connect with students and members of the business community." }] },
  { day: "Friday, February 19", events: [{ title: "Celebration and reflection", description: "Celebrate the people and experiences that make competition week special." }] },
];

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

      <section aria-labelledby="schedule-title" className="mt-16 scroll-mt-24 md:mt-[7.3125rem]" data-header-theme="light" id="schedule">
        <h2
          className="site-container font-din text-[2.25rem] font-medium leading-none text-[#111111] md:text-[2.75rem]"
          id="schedule-title"
        >
          Schedule
        </h2>
        <p className="site-container mt-4 font-dinText text-lg text-[#111111]">
          Draft activities for illustration only. The final schedule, times, and dress codes are to be confirmed.
        </p>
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
        <p className="site-container mt-6 max-w-[var(--layout-reading)] font-dinText text-xl leading-[1.4] text-[#111111]">
          Draft for review: SpirIT is about the energy and community that teams
          bring to CaseIT. It celebrates the connections, encouragement, and
          shared experiences that make competition week memorable.
        </p>
      </section>

      <div className="mt-20 pb-[clamp(12rem,40vw,30rem)] md:mt-[15.25rem]">
        <FieldGuide />
      </div>
    </main>
  );
}
