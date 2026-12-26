import FadeIn from "@/components/animations/FadeIn";

/** Shared introduction layout; Mission & Vision belongs only to About. */
export default function AboutIntro({
  variant = "about",
}: {
  variant?: "about" | "pivot";
}) {
  return (
    <div className="relative z-10 mx-auto w-[calc(100%-3rem)] md:ml-[36%] md:mr-0 md:w-auto md:pr-[var(--layout-gutter)]">
      <div
        className="flex min-h-svh items-center py-12 text-white md:py-16"
        data-header-theme="dark"
      >
        <FadeIn
          className={variant === "pivot" ? "w-full max-w-[56.25rem]" : "max-w-[37.5rem]"}
        >
          <h1 className="font-din text-[clamp(2.5rem,4.375vw,3.5rem)] font-medium leading-none md:leading-[1.29]">
            {variant === "pivot" ? "About Pivot" : "About"}
          </h1>
          <div className="mt-5 space-y-5 font-dinText text-xl leading-[1.3] md:mt-[0.9375rem] md:text-2xl">
            {variant === "pivot" ? (
              <>
                <p>
                  <strong>
                    A British Columbia based business technology management case
                    competition built for future leaders and innovators.
                  </strong>
                </p>
                <p>
                  PIVOT is a business technology management case competition
                  exclusive to B.C.&apos;s brightest undergraduate students,
                  challenging competitors to collaborate while leveraging their
                  knowledge and experiences to tackle real-world problems.
                </p>
                <p>
                  Designed to facilitate meaningful interactions between students
                  and industry professionals, PIVOT 2027 offers corporate sponsors
                  a day featuring events such as a networking session, workshops,
                  and awards. Your sponsorship will leave a lasting impression on
                  all of those who attend; be prepared to connect with the many
                  eager students that come your way.
                </p>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </FadeIn>
      </div>

      {variant === "about" && (
        <div data-header-theme="light">
          <FadeIn className="mt-32 max-w-[39rem] text-black md:mt-40" inView>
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
      )}
    </div>
  );
}
