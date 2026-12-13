import FadeIn from "@/components/animations/FadeIn";
import PageLink from "@/components/ui/PageLink";
import RevealImage from "@/components/media/RevealImage";

/*
 * Floating photos around the story section (desktop, lg+). Positions follow
 * Figma "home-revised" (435:876) at 1280px: `top` is measured from the top of this section,
 * `left` is a share of the section width (negative or past ~77% bleeds off
 * the page edge). Swap `src` in once real photos exist.
 *
 * `parallax` is the extra upward travel in px (+n → -n while the image
 * crosses the viewport), so every image rises faster than the text, as on
 * thibaud.film. About 1.25x to 1.5x scroll speed; the different values make
 * neighbours overtake each other. Each image sits at its Figma position
 * when it is centred in the viewport.
 */
const floatingImages = [
  { top: "4.9375rem", left: "83.75%", caption: "Caption", parallax: 180 },
  { top: "27.8125rem", left: "-6.25%", caption: "Caption", parallax: 260 },
  { top: "35.125rem", left: "81.64%", caption: "Caption", parallax: 140 },
  { top: "52.3125rem", left: "8.52%", caption: "Caption", parallax: 240 },
  { top: "59.625rem", left: "59.375%", caption: "Caption", parallax: 130 },
  { top: "76.9375rem", left: "19.14%", caption: "Caption", parallax: 200 },
] as const;

/* Below lg: a short staggered column instead, alternating sides and bleeding off the edge. */
const stackedImages = [
  { caption: "Caption", className: "self-end -mr-6" },
  { caption: "Caption", className: "self-start -ml-6" },
  { caption: "Caption", className: "self-end mr-6" },
] as const;

const imageWidth = "clamp(12rem, 23.4vw, 22rem)";

export default function CaseITStoryPreview() {
  return (
    <section
      aria-labelledby="caseit-story-title"
      className="relative z-[1] overflow-x-clip text-black"
      data-header-theme="light"
    >
      {/*
        lg+: the copy pins at mid-screen while the floating images rise past
        it (thibaud.film-style). The track is the pin range. It is transparent
        on lg so the footer gradient (globals.css, 43rem tall on desktop) fades
        in softly, and it ends while that gradient is still faint, so the copy
        never pins over the dark red. Section height still matches Figma
        (66.25 + 32.25 = 98.5rem).
      */}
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
      <div className="flex flex-col gap-16 px-6 pb-16 lg:hidden">
        {stackedImages.map((image, index) => (
          <RevealImage
            alt="CaseIT photo placeholder"
            caption={image.caption}
            className={image.className}
            key={index}
            parallax={60}
            width="min(62vw, 20rem)"
          />
        ))}
      </div>
      <div aria-hidden="true" className="relative h-[20rem] lg:h-[32.25rem]">
        <span
          className="absolute inset-x-0 bottom-0 h-[16.25rem]"
          data-header-theme="dark"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {floatingImages.map((image, index) => (
          <RevealImage
            alt="CaseIT photo placeholder"
            caption={image.caption}
            className="absolute"
            key={index}
            parallax={image.parallax}
            style={{ top: image.top, left: image.left }}
            width={imageWidth}
          />
        ))}
      </div>
    </section>
  );
}
