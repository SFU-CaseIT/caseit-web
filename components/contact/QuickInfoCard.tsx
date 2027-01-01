import type { ReactNode } from "react";
import { InstagramIcon, LinkedInIcon, MailIcon } from "./ContactIcons";
import { Text } from "@/components/ui/typography";
import SectionHeading from "@/components/ui/SectionHeading";
import { contentGapLg, headingGap } from "@/components/ui/spacing";

type QuickInfoItem = {
  label: string;
  href: string;
  description: string;
  icon: ReactNode;
  external?: boolean;
};

// Copy and links from Figma "contact-revised" (442:2659 / 442:2654 / 442:2664).
const items: QuickInfoItem[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/caseit-mis-case-competition/",
    description:
      "Stay updated with CaseIT announcements throughout the year and competition week.",
    icon: <LinkedInIcon className="size-5" />,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/caseitsfu/",
    description:
      "Discover behind-the-scenes of building CaseIT 2027 and CaseIT announcements.",
    icon: <InstagramIcon className="size-5" />,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:caseit@sfu.ca",
    description: "Ask us questions about the competition.",
    icon: <MailIcon className="size-5" />,
  },
];

export default function QuickInfoCard() {
  return (
    <section
      aria-labelledby="contact-quick-info-title"
      className="rounded-2xl bg-[#141414] px-6 pb-10 pt-6 text-white md:px-9 md:pt-[1.875rem]"
    >
      <SectionHeading center id="contact-quick-info-title" variant="h3">
        Quick Info
      </SectionHeading>
      <ul className={`${headingGap} flex flex-col ${contentGapLg} md:gap-10`}>
        {items.map((item) => (
          <li className="flex max-w-[16rem] flex-col gap-[5px]" key={item.label}>
            <a
              className="group inline-flex min-h-11 w-fit items-center gap-2 font-din text-xl font-medium leading-[1.2] underline decoration-[0.03em] underline-offset-2 transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)] hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:text-2xl"
              href={item.href}
              {...(item.external ? { rel: "noreferrer", target: "_blank" } : {})}
            >
              <span className="shrink-0">{item.icon}</span>
              {item.label}
            </a>
            <Text className="leading-[1.25]">{item.description}</Text>
          </li>
        ))}
      </ul>
    </section>
  );
}
