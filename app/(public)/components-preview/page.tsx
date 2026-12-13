import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaLink from "@/components/ui/CtaLink";
import SponsorCard, { LogoGrid } from "@/components/ui/SponsorCard";
import PageLink from "@/components/ui/PageLink";
import OcImageCarousel from "@/components/ui/OcImageCarousel";
import ScheduleDay from "@/components/ui/ScheduleDay";
import ProfileCard from "@/components/ui/ProfileCard";
import { Heading, Text } from "@/components/ui/typography";
import { NumberedCard, ProcessSteps, TestimonialCard, PositionCard, PortfolioCard, FaqItem, LocationCard, CategoryLegend, WelcomeCard, CircleImage, MapLabel } from "@/components/ui/cards";
import { MediaTextRow, ImagePlaceholder, ContactPrompt, CtaPanel, SponsorTierCard } from "@/components/ui/sections";

// Dev-only review page for components built from Figma (see DESIGN-AUDIT.md). Not linked anywhere.
export const metadata: Metadata = { title: "Components preview", robots: { index: false, follow: false } };

const logo = { logoSrc: "/imgs/ui/sample-sponsor-logo.png", logoAlt: "Microsoft", href: "https://www.microsoft.com" };
const events = [
  { title: "ReadyforIT", dressCode: "[Dress code]", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus mollis augue sed egestas malesuada." },
  { title: "Kickoff & Orientation", dressCode: "[Dress code]", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae iaculis elit." },
];

function Block({ title, dark, children }: { title: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <section className={dark ? "bg-[#111111] py-14 text-white" : "bg-white py-14 text-black"}>
      <div className="site-container">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest opacity-60">{title}</p>
        {children}
      </div>
    </section>
  );
}

export default function ComponentsPreview() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="-mt-20 pt-32 md:-mt-24">
      <Block title="Typography (Figma text styles)">
        <Heading variant="display-xl">Display XL 96</Heading>
        <Heading variant="display-lg">Display LG 56</Heading>
        <Heading variant="display-md">Display MD 44</Heading>
        <Heading variant="h1">H1 40</Heading>
        <Heading variant="h3">H3 28</Heading>
        <Heading variant="h6">H6 18</Heading>
        <Text variant="body-lg">Body LG 24 — DIN Regular</Text>
        <Text>Body MD 20</Text>
        <Text variant="body-sm">Body SM 15</Text>
      </Block>
      <Block title="CTA link — Default (hover to draw border)">
        <div className="flex flex-wrap gap-6">
          <CtaLink href="#">Request sponsorship package</CtaLink>
          <CtaLink href="mailto:caseit@sfu.ca" icon="email">Email now</CtaLink>
        </div>
      </Block>
      <Block dark title="CTA link — Inverse · Sponsor card Inverse · Logo grid">
        <div className="flex flex-wrap gap-6">
          <CtaLink color="inverse" href="#">Request sponsorship package</CtaLink>
          <CtaLink color="inverse" href="mailto:caseit@sfu.ca" icon="email">Email now</CtaLink>
        </div>
        <div className="mt-10 max-w-[15rem]"><SponsorCard {...logo} color="inverse" /></div>
        <LogoGrid className="mt-10" sponsors={Array(8).fill(logo)} />
      </Block>
      <Block title="Sponsor card Default · Page link">
        <div className="max-w-[15rem]"><SponsorCard {...logo} /></div>
        <div className="mt-10 flex flex-col items-start gap-6">
          <PageLink href="/about">Read the CaseIT Story</PageLink>
          <PageLink href="/sponsor">Learn more about sponsoring CaseIT</PageLink>
        </div>
      </Block>
      <Block title="OC image carousel · Schedule">
        <div className="max-w-[36.5rem]"><OcImageCarousel images={[{ src: "/imgs/ui/sample-oc.jpg", alt: "Organizing committee" }, { src: "/imgs/ui/sample-oc.jpg", alt: "Organizing committee, second photo" }]} /></div>
        <div className="mt-10 flex flex-wrap items-start gap-4">
          <ScheduleDay day="Monday, 14" events={events} />
          <ScheduleDay day="Tuesday, 15" events={events} />
          <ScheduleDay day="Wednesday, 16" defaultExpanded events={events} />
        </div>
      </Block>
      <Block title="Numbered cards · Process steps">
        <div className="grid gap-5 md:grid-cols-3">
          <NumberedCard number={1} title="The 6-Hour Short Case">Teams have six hours to diagnose a focused operational problem and pitch a clear, immediate solution.</NumberedCard>
          <NumberedCard number={2} title="The 24-Hour Enterprise Case">Teams spend 24 hours fully offline auditing a company’s enterprise architecture.</NumberedCard>
          <NumberedCard number={3} title="Executive Board Defense">Teams present live to enterprise CIOs, then answer 15 minutes of questions.</NumberedCard>
        </div>
        <ProcessSteps className="mt-14" steps={[{ title: "Invitation & Application", body: "Each year, invitations go out to past participating universities." }, { title: "Team Selection", body: "Each university selects four top undergraduate students." }, { title: "Registration & Arrival", body: "Confirmed teams complete registration and arrive in Vancouver." }]} />
      </Block>
      <Block title="Testimonials (spotlight · host)">
        <div className="grid gap-5 md:grid-cols-3">
          <TestimonialCard meta="2026 1st Place" name="University Name" quote="“Testimonial quote from a past competitor about their CaseIT experience.”" />
        </div>
        <TestimonialCard className="mt-6 max-w-[32rem]" meta="Team Host 2026" name="Robert Quan" quote="“Being a CaseIT Team Host was easily one of my most memorable university experiences.”" variant="host" />
      </Block>
      <Block title="Position · Portfolio · FAQ · Location · Map label">
        <div className="flex flex-wrap items-start gap-4">
          <PositionCard title="Chair">Leads the organizing committee and sets the overall direction for CaseIT.</PositionCard>
          <PortfolioCard className="w-[16rem]" title="Marketing">Marketing shapes how the world sees CaseIT.</PortfolioCard>
        </div>
        <FaqItem className="mt-8" question="How do I join the CaseIT team?">Applications open in September. Follow @caseitsfu on Instagram.</FaqItem>
        <CategoryLegend className="mt-8" />
        <LocationCard category="discoverit" className="mt-4 max-w-[29rem]" name="Location Name" />
        <MapLabel className="mt-6">Simon Fraser University</MapLabel>
      </Block>
      <Block title="Welcome card · Media + text rows">
        <div className="bg-[#f3f0f0] p-6"><WelcomeCard media={<CircleImage alt="Ananya Singh" src="/imgs/ui/sample-profile.png" />} signature="Ananya Singh" title="Welcome from the chair">“Lorem ipsum dolor sit amet, consectetur adipiscing elit.”</WelcomeCard></div>
        <MediaTextRow className="mt-12" heading="Management" media={<OcImageCarousel aspectRatio="515 / 243" images={[{ src: "/imgs/ui/sample-oc.jpg", alt: "Management team" }]} />}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</MediaTextRow>
        <MediaTextRow className="mt-12" heading="Talent Evaluation" layout="above" media={<ImagePlaceholder />}>Put your senior leadership on evaluation panels.</MediaTextRow>
      </Block>
      <Block title="Contact prompt · CTA panel · Sponsor tiers · Profile cards">
        <ContactPrompt ctaHref="mailto:caseit@sfu.ca" heading="Interested in bringing your university to CaseIT?" photoSrc="/imgs/ui/sample-avatar.png">Contact our Vice Chair of Competition Execution, Angela Lim, at caseit@sfu.ca.</ContactPrompt>
        <CtaPanel className="mt-12" ctaHref="mailto:caseit@sfu.ca" heading="Apply">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</CtaPanel>
        <div className="mt-12 flex flex-col gap-5">
          <SponsorTierCard layout="row" logos={<div className="w-[16rem]"><SponsorCard {...logo} /></div>} tier="title" title="Title sponsor">Lorem ipsum dolor sit amet.</SponsorTierCard>
          {(["platinum", "gold", "silver", "bronze", "inkind"] as const).map((t) => (
            <SponsorTierCard key={t} logos={<div className="w-[12rem]"><SponsorCard {...logo} /></div>} tier={t} title={`${t} sponsor`}>Lorem ipsum dolor sit amet.</SponsorTierCard>
          ))}
        </div>
        <div className="mt-12 grid max-w-[56rem] gap-4 md:grid-cols-3">
          <ProfileCard name="Ananya Singh" photoSrc="/imgs/ui/sample-profile.png" resumeHref="https://example.com" role="Chair" />
          <ProfileCard name="Angela Lim" role="Competition" />
        </div>
      </Block>
    </main>
  );
}
