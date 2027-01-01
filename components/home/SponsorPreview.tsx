import NetworkDecoration from "@/components/ui/NetworkDecoration";
import CtaLink from "@/components/ui/CtaLink";
import { LogoGrid } from "@/components/ui/SponsorCard";
import { textStyles } from "@/components/ui/typography";
import SectionHeading from "@/components/ui/SectionHeading";
import { headingGap } from "@/components/ui/spacing";

const partners = Array.from({ length: 8 }, () => ({
  logoSrc: "/imgs/sponsor/placeholder-logo-microsoft.webp",
  logoAlt: "Microsoft",
}));

export default function SponsorPreview() {
  return (
    <section
      aria-labelledby="sponsor-preview-title"
      className="relative mt-24 min-h-[65.8125rem] w-full overflow-hidden bg-ink py-16 text-white md:mt-32 md:pb-0 md:pt-[7.5rem]"
      data-header-theme="dark"
    >
      <NetworkDecoration
        graphics={[
          {
            crop: { x: 0, y: 0, width: 40, height: 75 },
            left: "75%",
            top: "-20vh",
            width: "100vw",
            rotation: -95,
            opacity: 0.85,
            loading: "lazy",
          },
        ]}
      />

      <div className="relative z-10 mx-auto w-[calc(100%-3rem)] max-w-[65.25rem]">
        <div className="max-w-[46rem]">
          <SectionHeading id="sponsor-preview-title">Sponsor</SectionHeading>
          <p className={`${headingGap} font-dinText text-xl leading-[1.4]`}>
            Traditional recruiting casts a wide net across unverified resumes.
          </p>
          <p className="mt-4 font-dinText text-xl leading-[1.4]">
            Partnering with CaseIT connects you directly to 64 vetted
            undergraduate MIS talents through exclusive resume book access,
            dedicated networking sessions, and direct recruitment channels.
          </p>
          <CtaLink
            className="mt-10"
            color="inverse"
            href="mailto:caseit@sfu.ca?subject=CaseIT%202027%20sponsorship%20package%20request"
          >
            Request sponsorship package
          </CtaLink>
        </div>

        <div className="mt-[6.5rem]">
          <h3 className={textStyles["h2"]}>
            Our trusted partners
          </h3>
          {/* Figma 435:876: 8 inverse (#3a3a3a) Sponsor cards, placeholder Microsoft logos. */}
          <LogoGrid className="mt-10 max-w-[65.25rem]" color="inverse" columns={4} sponsors={partners} />
        </div>
      </div>
    </section>
  );
}
