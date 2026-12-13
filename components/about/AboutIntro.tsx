import FadeIn from "@/components/animations/FadeIn";

/**
 * "About" hero + "Mission & Vision", shared by /about and /about/pivot
 * (Figma "about-revised" 223:9130 and "about-pivot" 551:767 use the same
 * text and layout). `missionOffset` is the gap between the two blocks:
 * Figma leaves ~847px on About and ~457px on PIVOT.
 */
export default function AboutIntro({
  missionOffset = "about",
}: {
  missionOffset?: "about" | "pivot";
}) {
  return (
    <div className="relative z-10 mx-auto w-[calc(100%-3rem)] md:ml-[36%] md:mr-0 md:w-auto md:pr-[var(--layout-gutter)]">
      <div className="text-white" data-header-theme="dark">
        <FadeIn className="max-w-[37.5rem]">
          <h1 className="font-din text-[clamp(2.5rem,4.375vw,3.5rem)] font-medium leading-none md:leading-[1.29]">
            About
          </h1>
          <div className="mt-5 space-y-5 font-dinText text-xl leading-[1.3] md:mt-[0.9375rem] md:text-2xl">
            <p>
              CaseIT is the world&apos;s premier international undergraduate
              management information systems (MIS) case competition.
            </p>
            <p className="max-w-[36rem]">
              The brightest business students from across the globe converge in
              Vancouver, BC, to put their skills to the test in this week-long
              event.
            </p>
            <p className="max-w-[36rem]">
              With opportunities to network, explore, and learn, we promise that
              your CaseIT experience is one that you will never forget.
            </p>
          </div>
        </FadeIn>
      </div>

      <div data-header-theme="light">
        <FadeIn
          className={`max-w-[39rem] text-black ${
            missionOffset === "about"
              ? "mt-40 md:mt-[clamp(20rem,66vw,53rem)]"
              : "mt-40 md:mt-[clamp(16rem,35.7vw,28.5rem)]"
          }`}
          inView
        >
          <h2 className="font-din text-[2.5rem] font-medium leading-[1.3]">
            Mission &amp; Vision
          </h2>
          <p className="mt-5 font-dinText text-xl leading-[1.3] md:mt-[2.0625rem] md:text-2xl">
            As a premier undergraduate Management Information Systems (MIS) case
            competition, CaseIT challenges the world&rsquo;s sharpest undergraduate
            minds to solve real enterprise technology crises under rigorous,
            zero-connectivity conditions
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
