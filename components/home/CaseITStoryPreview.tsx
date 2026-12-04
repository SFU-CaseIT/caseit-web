import FadeIn from "@/components/animations/FadeIn";
import ReadCaseITStoryButton from "@/components/home/ReadCaseITStoryButton";

export default function CaseITStoryPreview() {
  return (
    <section
      aria-labelledby="caseit-story-title"
      className="bg-white text-black"
      data-header-theme="light"
    >
      <div className="mx-auto flex w-full max-w-[41.375rem] flex-col items-center px-6 py-60 text-center">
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
              Every February, we bring the world&apos;s most capable MIS talents
              to Vancouver to collaborate, tackle rigorous enterprise challenges,
              and transform digital strategies during competition week.
            </p>
          </div>
        </FadeIn>
        <div className="mt-8">
          <ReadCaseITStoryButton />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="relative h-[34rem]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, white 0%, var(--caseit-red) 52%, black 100%)",
        }}
      >
        <span
          className="absolute inset-x-0 bottom-0 h-[48%]"
          data-header-theme="dark"
        />
      </div>
    </section>
  );
}
