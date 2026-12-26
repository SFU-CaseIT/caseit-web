import Image from "next/image";
import PageLink from "@/components/ui/PageLink";
import { Text } from "@/components/ui/typography";
import {
  applyCopy,
  applyEmail,
  eligibility,
  portfolios,
  positions,
  testimonials,
} from "./joinData";

/** 1072px content column at desktop (Figma's cards run x 105–1177 in the 1280 frame). */
export const joinContainer = "mx-auto w-full max-w-[71rem] px-4 md:px-8";

/** Figma section headings: DIN Cond Medium 56px at 1280. */
const sectionTitle =
  "font-din font-medium leading-[1.29] text-[clamp(2.25rem,4.375vw,3.5rem)]";

const easeOut = "ease-[cubic-bezier(0,0,0.2,1)]";

export function PortfoliosSection() {
  return (
    <section aria-labelledby="join-portfolios" className={`${joinContainer} text-[#111]`}>
      <h2 className={`${sectionTitle} rounded-lg bg-[#f3f0f0] px-6 py-6`} id="join-portfolios">
        Portfolios
      </h2>
      <ul className="mt-6 grid grid-cols-1 gap-[1.4375rem] sm:grid-cols-2 lg:mt-[1.6875rem] lg:grid-cols-4">
        {portfolios.map((portfolio) => (
          <li
            className="flex flex-col items-center rounded-2xl bg-[#f3f0f0] px-5 pb-9 pt-10 lg:min-h-[23.6875rem]"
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
      <Image
        alt="The CaseIT 2027 organizing committee"
        className="mt-10 aspect-[4/3] w-full rounded-xl object-cover sm:aspect-video"
        height={1600}
        sizes="(min-width: 1136px) 1072px, 100vw"
        src="/imgs/about/oc/oc-all.webp"
        width={2400}
      />
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="join-testimonials" className="bg-[#111] text-white" data-header-theme="dark">
      <div className={`${joinContainer} pb-24 pt-12 md:pb-[11.625rem] md:pt-[3.9375rem]`}>
        <h2 className={sectionTitle} id="join-testimonials">
          Testimonials
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-8 md:mt-10 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <li
              className="flex items-center rounded-lg bg-[#5f5f5f] px-6 py-8 md:min-h-[12.5rem] md:pb-[3.0625rem] md:pl-[2.0625rem] md:pr-[2.8125rem] md:pt-10"
              key={index}
            >
              <figure className="flex items-center gap-6">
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
    <section aria-labelledby="join-positions" className={`${joinContainer} text-[#111]`}>
      <h2 className={sectionTitle} id="join-positions">
        Positions
      </h2>
      <ul className="mt-6 grid gap-5 md:mt-[1.9375rem] md:grid-cols-2">
        {positions.map((position, index) => (
          <li
            className={`flex flex-col items-start gap-2 rounded-2xl bg-[#f3f0f0] p-6 leading-[1.29] sm:flex-row sm:gap-6 ${index === positions.length - 1 && positions.length % 2 !== 0 ? "md:col-span-2" : ""}`}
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
      className="mx-auto flex w-full max-w-[calc(32.1875rem+2rem)] flex-col items-center gap-10 px-4 text-[#111]"
    >
      <h2 className={`${sectionTitle} text-center`} id="join-eligibility">
        Eligibility
      </h2>
      <ul className="flex w-full list-disc flex-col gap-[1.625rem] ps-[1.875rem] font-dinText text-lg leading-[1.3] md:text-xl">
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
      <div className="mx-auto flex w-full max-w-[47.3125rem] flex-col items-center gap-10 rounded-xl bg-[#111] px-6 py-12 text-white md:px-[14rem]">
        <h2 className={`${sectionTitle} whitespace-nowrap`} id="join-apply">
          Apply
        </h2>
        <Text className="w-full max-w-[19.3125rem] text-center leading-[1.3]">{applyCopy}</Text>
        <a
          className={`inline-flex items-center gap-[0.9375rem] border border-white px-5 py-4 font-dinText text-xl leading-[1.3] transition-colors duration-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${easeOut}`}
          href={`mailto:${applyEmail}`}
        >
          <Image
            alt=""
            height={37}
            src="/svgs/join/email-icon.svg"
            unoptimized
            width={52}
          />
          Email now
        </a>
      </div>
    </section>
  );
}
