import { Metadata } from "next";
import NetworkDecoration from "@/components/NetworkDecoration";
import FadeIn from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about CaseIT, its mission, and the international management information systems case competition it organizes.",
};

export default function About() {
  return (
    <main
      className="relative -mt-20 min-h-[48rem] overflow-hidden pb-[6rem] pt-[13rem] text-white md:-mt-24 md:pb-[8rem] md:pt-[17rem]"
      data-header-theme="dark"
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

      <div className="relative z-10 mx-auto w-[calc(100%-3rem)] max-w-[68rem]">
        <div className="ml-auto w-full max-w-[34rem] md:mr-[9rem]">
          <FadeIn>
            <h1 className="page-hero-title font-din font-medium leading-tight">
              About
            </h1>

            <div className="page-hero-description mt-[1.125rem] space-y-[1.25rem] leading-[1.35]">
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
      </div>
    </main>
  );
}
