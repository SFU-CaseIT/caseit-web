import Image from "next/image";
import CtaLink from "@/components/ui/CtaLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { contentGapLg, headingGap } from "@/components/ui/spacing";

/** Figma "Interested in bringing your university to CaseIT?" (541:613). */
export default function BringYourUniversity() {
  return (
    <section
      aria-labelledby="bring-university-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[59.5625rem] text-black"
    >
      <SectionHeading id="bring-university-title">
        Interested in bringing your university to CaseIT?
      </SectionHeading>

      <div className={`${headingGap} flex flex-col ${contentGapLg} md:flex-row md:items-start md:gap-14`}>
        <Image
          alt="Angela Lim, Vice Chair of Competition Execution"
          className="size-28 shrink-0 rounded-full object-cover md:size-[8.9375rem]"
          height={143}
          src="/imgs/compete/angela-lim.webp"
          width={143}
        />
        <div className="flex min-w-0 flex-col items-start gap-10">
          <p className="font-dinText text-lg leading-[1.3] md:text-xl">
            Contact our Vice Chair of Competition Execution, Angela Lim, at{" "}
            <a className="hover:underline" href="mailto:caseit@sfu.ca">
              caseit@sfu.ca
            </a>{" "}
            and we’ll share details on invitations and eligibility.
          </p>

          <CtaLink href="mailto:caseit@sfu.ca" icon="email">
            Email now
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
