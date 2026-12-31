import type { CSSProperties } from "react";
import FadeIn from "@/components/ui/FadeIn";
import PageLink from "@/components/ui/PageLink";
import RevealImage from "@/components/ui/RevealImage";
import { textStyles } from "@/components/ui/typography";
import SectionHeading from "@/components/ui/SectionHeading";
import { headingGap } from "@/components/ui/spacing";

/*
 * Scattered photos. On lg+ they sit beside the pinned text: `size` and `inset`
 * are fractions of the side gutter (keep size + inset below 1 so they never
 * cover the text). Below lg they stagger above and below it.
 */
type StoryImage = {
  side: "left" | "right";
  top: string;
  size: number;
  inset: number;
  parallax: number;
};

const imagesBefore: StoryImage[] = [
  { side: "left", top: "4rem", size: 0.82, inset: 0.08, parallax: 32 },
  { side: "right", top: "18rem", size: 0.68, inset: 0.24, parallax: 72 },
  { side: "left", top: "33rem", size: 0.62, inset: 0.3, parallax: 64 },
];

const imagesAfter: StoryImage[] = [
  { side: "right", top: "47rem", size: 0.86, inset: 0.06, parallax: 40 },
  { side: "left", top: "62rem", size: 0.76, inset: 0.12, parallax: 48 },
  { side: "right", top: "76rem", size: 0.64, inset: 0.28, parallax: 80 },
];

function ScatteredImages({ images, className }: { images: StoryImage[]; className: string }) {
  return (
    <div className={`flex flex-col gap-5 px-6 lg:pointer-events-none lg:absolute lg:inset-0 lg:block lg:p-0 ${className}`}>
      {images.map(({ side, top, size, inset, parallax }) => (
        <RevealImage
          alt="CaseIT photo placeholder"
          caption="Caption"
          className={`w-[68%] max-w-[20rem] lg:absolute lg:top-(--top) lg:w-[calc((100%-41.375rem)/2*var(--size))] lg:max-w-[18rem] ${
            side === "left"
              ? "self-start lg:left-[calc((100%-41.375rem)/2*var(--inset))]"
              : "self-end lg:right-[calc((100%-41.375rem)/2*var(--inset))]"
          }`}
          key={top}
          parallax={parallax}
          sizes="(min-width: 1024px) 18rem, 68vw"
          style={{ "--top": top, "--size": size, "--inset": inset } as CSSProperties}
        />
      ))}
    </div>
  );
}

export default function CaseITStoryPreview() {
  return (
    <section
      aria-labelledby="caseit-story-title"
      className="relative z-[1] overflow-x-clip text-black"
      data-header-theme="light"
    >
      <div className="bg-white lg:relative lg:h-[96rem] lg:bg-transparent lg:pt-60">
        <ScatteredImages className="pt-12" images={imagesBefore} />
        <div className="mx-auto flex w-full max-w-[41.375rem] flex-col items-center px-6 py-12 text-center lg:sticky lg:top-[calc(50svh-10.625rem)] lg:z-10 lg:py-0">
          <FadeIn inView>
            <div className="flex min-h-[14.25rem] w-full flex-col items-center justify-end">
              <SectionHeading id="caseit-story-title" variant="h1">
                24 years bridging business and technology
              </SectionHeading>
              <p className={`${headingGap} max-w-[30.75rem] ${textStyles["body-md"]}`}>
                Since 2004, CaseIT has grown from a local SFU competition into a
                global academic competition.
              </p>
              <p className={`mt-5 max-w-[34.4375rem] ${textStyles["body-md"]}`}>
                Every February, we bring the world&apos;s most capable MIS
                talents to Vancouver to collaborate, tackle rigorous enterprise
                challenges, and transform digital strategies during competition
                week.
              </p>
            </div>
          </FadeIn>
          <div className="mt-8">
            <PageLink href="/about">Read the CaseIT Story</PageLink>
          </div>
        </div>
        <ScatteredImages className="pb-12" images={imagesAfter} />
      </div>
      <div aria-hidden="true" className="relative h-[24rem] md:h-[40rem]">
        <span
          className="absolute inset-x-0 bottom-0 h-[16.25rem]"
          data-header-theme="dark"
        />
      </div>
    </section>
  );
}
