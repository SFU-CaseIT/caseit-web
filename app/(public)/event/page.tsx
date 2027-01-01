import type { Metadata } from "next";
import dynamic from "next/dynamic";
import PageHero from "@/components/layout/PageHero";
import { headingGap, heroGap, pageBottomGap, sectionGap } from "@/components/ui/spacing";
import type { ScheduleDay } from "@/components/event/Schedule";
// import SponsorTiers from "@/components/event/SponsorTiers";
import WelcomeSection from "@/components/event/WelcomeSection";
import PinnedHero from "@/components/layout/PinnedHero";
import SectionHeading from "@/components/ui/SectionHeading";

const Schedule = dynamic(() => import("@/components/event/Schedule"), {
  loading: () => <div className="min-h-[20rem]" />,
});
const FieldGuide = dynamic(() => import("@/components/event/FieldGuide"), {
  loading: () => <div className="min-h-[24rem] md:min-h-[40rem]" />,
});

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
    <main className={`relative -mt-20 md:-mt-24 ${pageBottomGap}`}>
      <PinnedHero>
        <PageHero
          className="site-container max-w-[68.25rem] text-white"
          description="Everything you need for competition week, February 14–19, 2027."
          descriptionClassName="max-w-[28.0625rem]"
          title="CaseIT 2027"
        />
      </PinnedHero>

      <WelcomeSection />

      <section aria-labelledby="schedule-title" className={`scroll-mt-24 ${heroGap}`} data-header-theme="light" id="schedule">
        <SectionHeading className="site-container max-w-[68.25rem] text-ink" id="schedule-title">
          Schedule
        </SectionHeading>
        <div className={headingGap}>
          <Schedule days={scheduleDays} />
        </div>
      </section>

      <section
        aria-labelledby="spirit-title"
        className={`${sectionGap} min-h-[20rem] bg-pink-100 py-12 md:min-h-[37.75rem] md:py-16`}
        data-header-theme="light"
      >
        <div className="site-container max-w-[68.25rem]">
          <SectionHeading className="text-ink" id="spirit-title" variant="h1">
            Spir<span className="text-caseit-red">IT</span>
          </SectionHeading>
          <div className={`${headingGap} max-w-[var(--layout-reading)] space-y-6 font-dinText text-xl leading-[1.4] text-ink`}>
            <p>
              <strong>Are you ready to show some SpirIT?</strong>{" "}
              This year, we&apos;re bringing SpirIT into the CaseIT 2027 competition week! Throughout the event, you&apos;ll take part in engaging challenges and attend pillar events that will add to your team&apos;s SpirIT.
            </p>
            <p>
              <strong>How will SpirIT be measured?</strong>{" "}
              You and your team can accumulate points by completing our social media and daily challenges, actively participating in our events, and displaying an overall spirITed attitude throughout the week!
            </p>
            <p>
              It&apos;s a thrilling opportunity to showcase your school pride and demonstrate your enthusiasm for CaseIT 2027! The team with the most SpirIT points will receive the SpirIT prize at our Awards Banquet. Good luck!
            </p>
          </div>
        </div>
      </section>

      <div className={sectionGap}>
        <FieldGuide />
      </div>

      {/* Sponsor section is temporarily disabled while we wait for sponsors. */}
      {/*
      <div className="mt-24 pb-[clamp(12rem,69.2vw,55.375rem)] md:mt-[30rem]">
        <SponsorTiers />
      </div>
      */}
    </main>
  );
}

// Revalidate the statically generated page once a day (ISR).
export const revalidate = 86400;