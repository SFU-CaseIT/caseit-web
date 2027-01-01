import FadeIn from "@/components/ui/FadeIn";
import { textStyles } from "@/components/ui/typography";
import { headingGap } from "@/components/ui/spacing";

const column =
  "mx-auto w-[calc(100%-3rem)] md:ml-[36%] md:mr-0 md:w-auto md:pr-[var(--layout-gutter)]";

export default function AboutIntro({
  variant = "about",
}: {
  variant?: "about" | "pivot";
}) {
  return (
    <div className={`relative z-10 ${column}`}>
      <div
        className="flex min-h-svh items-center py-12 text-white md:py-16"
        data-header-theme="dark"
      >
        <FadeIn
          className={variant === "pivot" ? "w-full max-w-[56.25rem]" : "max-w-[37.5rem]"}
        >
          <h1 className="page-hero-title">
            {variant === "pivot" ? "About Pivot" : "About"}
          </h1>
          <div className="page-hero-description space-y-5">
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
    </div>
  );
}

export function MissionVision() {
  return (
    <div className={`relative z-10 ${column}`} data-header-theme="light">
      <FadeIn className="max-w-[39rem] text-black" inView>
        <h2 className={textStyles["h1"]}>
          Mission &amp; Vision
        </h2>
        <p className={`${headingGap} font-dinText text-xl leading-[1.3] md:text-2xl`}>
          As a premier undergraduate Management Information Systems (MIS) case
          competition, CaseIT challenges the world&rsquo;s sharpest undergraduate
          minds to solve real enterprise technology crises under rigorous,
          zero-connectivity conditions
        </p>
      </FadeIn>
    </div>
  );
}
