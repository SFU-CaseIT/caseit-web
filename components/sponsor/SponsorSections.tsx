import Image from "next/image";
import FadeIn from "@/components/animations/FadeIn";
import NetworkDecoration from "@/components/NetworkDecoration";
import DrawBorderLink from "./DrawBorderLink";

const sectionTitle =
  "font-din text-[clamp(2.25rem,4.375vw,3.5rem)] font-medium leading-[1.29]";

/** Dark full-bleed band: "Why sponsor?" */
export function WhySponsor() {
  return (
    <section
      aria-labelledby="why-sponsor-title"
      className="relative overflow-hidden bg-[#111111] px-6 py-24 text-white md:min-h-[50rem] md:pb-[19rem] md:pt-[11rem]"
      data-header-theme="dark"
    >
      <NetworkDecoration
        graphics={[
          {
            crop: { x: 45, y: 0, width: 50, height: 100 },
            left: "-15rem",
            top: "-20rem",
            width: "100vw",
            rotation: 80,
            opacity: 0.85,
            loading: "lazy",
            mobile: { left: "-30rem", top: "-6rem", width: "40rem" },
          },
        ]}
      />
      <FadeIn className="relative z-10 mx-auto max-w-[33.375rem] text-center" inView>
        <h2 className={sectionTitle} id="why-sponsor-title">
          Why sponsor?
        </h2>
        <p className="mx-auto mt-10 max-w-[30rem] font-dinText text-xl leading-[1.3] md:text-2xl">
          CaseIT 2027 invites our corporate partners to contribute to years of
          academic excellence.
        </p>
        <p className="mt-4 font-dinText text-xl leading-[1.3] md:text-2xl">
          In collaboration, we aim to foster meaningful connections, provide
          industry expertise, and enable professional growth amongst our rising
          leaders in business and technology.
        </p>
      </FadeIn>
    </section>
  );
}

const benefits = [
  {
    title: "Vetted Technical & Business Problem-Solving Talent",
    text: "Connect directly with elite international student talent without going through traditional recruiting channels. Our competitors have already demonstrated technical poise under high-pressure case conditions.",
    image: "/imgs/sponsorOverview/SponsOverview1.png",
    alt: "Students presenting to an audience at CaseIT",
  },
  {
    title: "Brand Visibility & Equity",
    text: "Gain high-level visibility by positioning your corporate brand, products, and leadership opportunities directly before executive judges, faculty advisors, corporate decision-makers, and elite MIS student leaders.",
    image: "/imgs/sponsorOverview/SponsOverview2.png",
    alt: "Participants greeting each other at CaseIT",
  },
  {
    title: "Talent Evaluation",
    text: "Put your senior leadership on evaluation panels. Watch candidates present strategic solutions in real time and evaluate their problem-solving instincts firsthand. ",
    image: "/imgs/sponsorOverview/SponsOverview3.png",
    alt: "An audience listening at a CaseIT event",
  },
];

/** Three benefit rows with event photos beside the text. */
export function SponsorBenefits() {
  return (
    <section
      aria-label="Sponsor benefits"
      className="mx-auto flex w-[calc(100%-3rem)] max-w-[58.375rem] flex-col gap-20 text-black md:gap-[6.5rem]"
      data-header-theme="light"
    >
      {benefits.map((benefit) => (
        <article key={benefit.title}>
          <FadeIn inView>
            <h2 className={sectionTitle}>{benefit.title}</h2>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-[435fr_456fr] md:gap-10">
            <Image
              alt={benefit.alt}
              className="aspect-[435/333] w-full object-cover"
              height={333}
              sizes="(min-width: 768px) 28rem, 90vw"
              src={benefit.image}
              width={435}
            />
            <p className="font-dinText text-xl leading-[1.29] md:text-2xl">{benefit.text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

/** "Let’s talk about your benefits" contact block. */
export function SponsorContact() {
  return (
    <section
      aria-labelledby="sponsor-contact-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[58.375rem] text-black"
      data-header-theme="light"
      id="contact"
    >
      <FadeIn inView>
        <h2 className={sectionTitle} id="sponsor-contact-title">
          Let’s talk about your benefits
        </h2>
      </FadeIn>
      <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-14 md:mt-10">
        <Image
          alt="Jessie Lin, Vice Chair of Operations"
          className="h-[8.9375rem] w-[8.9375rem] shrink-0 rounded-full object-cover"
          height={286}
          src="/images/sponsor/jessie-lin.png"
          width={286}
        />
        <div className="flex max-w-[36.5625rem] flex-col items-start gap-10">
          <p className="font-dinText text-lg leading-[1.3] md:text-xl">
            Contact our Vice Chair of Operations, Jessie Lin, at{" "}
            <a className="underline-offset-2 hover:underline" href="mailto:caseit@sfu.ca">
              caseit@sfu.ca
            </a>
            . We look forward to working with you to make the most of your
            contribution to CaseIT 2027.
          </p>
          <DrawBorderLink
            gradientId="sponsor-email-gradient"
            href="mailto:caseit@sfu.ca"
            icon={
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="h-[2.5625rem] w-[3.375rem] shrink-0" height={41} src="/images/sponsor/mail.svg" width={54} />
            }
            tone="dark"
          >
            Email now
          </DrawBorderLink>
        </div>
      </div>
    </section>
  );
}
