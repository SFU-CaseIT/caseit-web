import FadeIn from "@/components/animations/FadeIn";
import PageLink from "@/components/ui/PageLink";
import RevealImage from "@/components/media/RevealImage";

const images = [
  { className: "justify-self-end lg:justify-self-start" },
  { className: "justify-self-start lg:justify-self-center lg:mt-12" },
  { className: "justify-self-end" },
  { className: "hidden lg:block lg:justify-self-start" },
  { className: "hidden lg:block lg:justify-self-center lg:mt-12" },
  { className: "hidden lg:block lg:justify-self-end" },
] as const;

export default function CaseITStoryPreview() {
  return (
    <section
      aria-labelledby="caseit-story-title"
      className="relative z-[1] overflow-x-clip text-black"
      data-header-theme="light"
    >
      <div className="bg-white lg:h-[66.25rem] lg:bg-transparent lg:pt-60">
        <div className="mx-auto flex w-full max-w-[41.375rem] flex-col items-center px-6 py-60 text-center lg:sticky lg:top-[calc(50svh-10.625rem)] lg:z-10 lg:py-0">
          <FadeIn inView>
            <div className="flex min-h-[14.25rem] w-full flex-col items-center justify-end">
              <h2
                className="font-din text-[clamp(2rem,3.125vw,2.5rem)] font-medium leading-[1.3]"
                id="caseit-story-title"
              >
                24 years bridging business and technology
              </h2>
              <p className="mt-10 max-w-[30.75rem] font-dinText text-[1.25rem] leading-none">
                Since 2004, CaseIT has grown from a local SFU competition into a
                global academic competition.
              </p>
              <p className="mt-5 max-w-[34.4375rem] font-dinText text-[1.25rem] leading-none">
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
      </div>
      <div className="site-container grid max-w-6xl grid-cols-1 gap-x-8 gap-y-16 pt-16 md:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <RevealImage
            alt="CaseIT photo placeholder"
            caption="Caption"
            className={`w-full max-w-[20rem] ${image.className}`}
            key={index}
            parallax={12}
            width="100%"
          />
        ))}
      </div>
      <div aria-hidden="true" className="relative h-[20rem] md:h-[32.25rem]">
        <span
          className="absolute inset-x-0 bottom-0 h-[16.25rem]"
          data-header-theme="dark"
        />
      </div>
    </section>
  );
}
