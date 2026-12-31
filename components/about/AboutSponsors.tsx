import Image from "next/image";
import Link from "next/link";
import PageLink from "@/components/ui/PageLink";

type Sponsor = { name: string; logo: string; href?: string };

/**
 * Figma shows twelve copies of one placeholder "Sponsor card" (Microsoft
 * logo). Swap these entries for the real 2027 sponsors when they're known.
 */
const sponsors: Sponsor[] = Array.from({ length: 12 }, () => ({
  name: "Microsoft",
  logo: "/imgs/about/sponsor-placeholder-microsoft.webp",
}));

function CornerArrow() {
  return (
    <svg
      aria-hidden="true"
      className="absolute right-[6.09%] top-[14.15%] h-[0.625rem] w-[0.625rem] opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
      fill="none"
      viewBox="0 0 10 10"
    >
      <path d="M0 10L10 0M10 10V0H0" stroke="#D9D9D9" strokeLinejoin="round" />
    </svg>
  );
}

function SponsorCard({ sponsor }: { sponsor: Sponsor }) {
  const card = (
    <span className="group relative flex h-full items-center justify-center rounded-xl border border-transparent bg-card-inverse p-6 transition-colors duration-200 ease-[cubic-bezier(0,0,0.2,1)] hover:border-grey-100 md:p-8">
      <CornerArrow />
      <Image
        alt={sponsor.name}
        className="h-auto w-full max-w-[10.375rem]"
        height={42}
        src={sponsor.logo}
        width={166}
      />
    </span>
  );

  return sponsor.href ? (
    <Link className="block h-full rounded-xl" href={sponsor.href} rel="noreferrer" target="_blank">
      {card}
    </Link>
  ) : (
    card
  );
}

export default function AboutSponsors() {
  return (
    <>
      <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-[4.5rem] md:grid-cols-4 md:gap-5">
        {sponsors.map((sponsor, index) => (
          <li key={`${sponsor.name}-${index}`}>
            <SponsorCard sponsor={sponsor} />
          </li>
        ))}
      </ul>
      <div className="mt-12 flex justify-center md:mt-[4.5rem]">
        <PageLink href="/sponsor">Learn more about sponsoring CaseIT</PageLink>
      </div>
    </>
  );
}
