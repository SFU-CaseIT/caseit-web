import Image from "next/image";
import { svgIcons } from "@/public/svgs/icons";
import CtaLink from "@/components/ui/CtaLink";
import PageLink from "@/components/ui/PageLink";
import { Text } from "@/components/ui/typography";
import SectionHeading from "@/components/ui/SectionHeading";
import { contentGap, contentGapLg, headingGap } from "@/components/ui/spacing";
import {
  applyCopy,
  eligibility,
  instagramUrl,
  linkedinUrl,
  portfolios,
  positions,
  testimonials,
} from "./joinData";

/** 1072px content column at desktop (Figma's cards run x 105–1177 in the 1280 frame). */
export const joinContainer = "mx-auto w-full max-w-[71rem] px-4 md:px-8";

export function PortfoliosSection() {
  return (
    <section aria-labelledby="join-portfolios" className={`${joinContainer} text-ink`}>
      <SectionHeading id="join-portfolios">Portfolios</SectionHeading>
      <ul className={`${headingGap} grid grid-cols-1 ${contentGap} sm:grid-cols-2 lg:grid-cols-4`}>
        {portfolios.map((portfolio) => (
          <li
            className="flex flex-col items-center rounded-2xl bg-pink-100 px-5 pb-9 pt-10 lg:min-h-[23.6875rem]"
            key={portfolio.name}
          >
            <div className="flex h-20 items-center justify-center">
              <Image
                alt=""
                height={portfolio.icon.height}
                src={portfolio.icon.src}
                unoptimized
                width={portfolio.icon.width}
              />
            </div>
            <h3 className="mt-[1.3125rem] text-center font-din text-2xl font-medium leading-[1.29]">
              {portfolio.name}
            </h3>
            <Text
              className={`mt-[1.125rem] w-full leading-[1.3] ${
                portfolio.centerDescription ? "text-center" : "text-left"
              }`}
            >
              {portfolio.description}
            </Text>
          </li>
        ))}
      </ul>
      <PageLink className="mt-8" href="/event">
        Meet the 2027 team
      </PageLink>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="join-testimonials" className="bg-ink text-white" data-header-theme="dark">
      <div className={`${joinContainer} pb-24 pt-12 md:pb-[11.625rem] md:pt-[3.9375rem]`}>
        <SectionHeading id="join-testimonials">Testimonials</SectionHeading>
        <ul className={`${headingGap} grid grid-cols-1 ${contentGapLg} lg:grid-cols-2`}>
          {testimonials.map((testimonial, index) => (
            <li
              className="flex items-center rounded-lg bg-grey-400 px-6 py-8 md:min-h-[12.5rem] md:pb-[3.0625rem] md:pl-[2.0625rem] md:pr-[2.8125rem] md:pt-10"
              key={index}
            >
              <figure className={`flex items-center ${contentGap}`}>
                {testimonial.image ? (
                  <Image
                    alt={testimonial.attribution}
                    className="size-20 shrink-0 rounded-full object-cover md:size-[6.9375rem]"
                    height={111}
                    src={testimonial.image}
                    width={111}
                  />
                ) : (
                  <Image
                    alt=""
                    className="size-20 shrink-0 md:size-[6.9375rem]"
                    height={111}
                    src="/svgs/join/testimonial-placeholder.svg"
                    unoptimized
                    width={111}
                  />
                )}
                <div className="flex max-w-[18.6875rem] flex-col gap-3 leading-[1.29]">
                  <Text as="blockquote" className="leading-[1.29]">
                    {testimonial.quote}
                  </Text>
                  <figcaption className="font-din text-lg font-medium">
                    {testimonial.attribution}
                  </figcaption>
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PositionsSection() {
  return (
    <section aria-labelledby="join-positions" className={`${joinContainer} text-ink`}>
      <SectionHeading id="join-positions">Positions</SectionHeading>
      <ul className={`${headingGap} grid ${contentGap} md:grid-cols-2`}>
        {positions.map((position, index) => (
          <li
            className={`flex flex-col items-start gap-2 rounded-2xl bg-pink-100 p-6 leading-[1.29] sm:flex-row sm:gap-6 ${index === positions.length - 1 && positions.length % 2 !== 0 ? "md:col-span-2" : ""}`}
            key={position.title}
          >
            <h3 className="shrink-0 font-din text-2xl font-medium sm:w-28">
              {position.title}
            </h3>
            <Text className="min-w-0 flex-1 leading-[1.3]">
              {position.description}
            </Text>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EligibilitySection() {
  return (
    <section
      aria-labelledby="join-eligibility"
      className="mx-auto flex w-full max-w-[calc(32.1875rem+2rem)] flex-col items-center gap-4 px-4 text-ink"
    >
      <SectionHeading center id="join-eligibility">Eligibility</SectionHeading>
      <ul className={`flex w-full list-disc flex-col ${contentGap} ps-[1.875rem] font-dinText text-lg leading-[1.3] md:text-xl`}>
        {eligibility.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function ApplySection() {
  return (
    <section aria-labelledby="join-apply" className="relative z-10 px-4">
      <div className="mx-auto flex w-full max-w-[47.3125rem] flex-col items-center gap-4 rounded-xl bg-ink px-6 py-12 text-white md:px-12">
        <SectionHeading center id="join-apply" variant="display-md">
          {applyCopy.headline}
        </SectionHeading>
        <Text className="w-full max-w-[24rem] text-center leading-[1.3]">{applyCopy.body}</Text>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <CtaLink
            className="justify-center"
            color="inverse"
            external
            gapClassName="gap-1"
            href={instagramUrl}
            icon={svgIcons.instagram}
            iconClassName="flex shrink-0 items-center justify-center"
          >
            Follow on Instagram
          </CtaLink>
          <CtaLink
            className="justify-center"
            color="inverse"
            external
            gapClassName="gap-1"
            href={linkedinUrl}
            icon={svgIcons.linkedin}
            iconClassName="flex shrink-0 items-center justify-center"
          >
            Follow on LinkedIn
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
