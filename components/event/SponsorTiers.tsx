import Image from "next/image";
import { Text } from "@/components/ui/typography";

/** `href` (sponsor website) makes the card a link that opens in a new tab. */
type Sponsor = { name: string; logo: string; href?: string };

type Tier = {
  label: string;
  sponsor: Sponsor;
  paragraphs: string[];
  /** Card background; the left rule uses the same colour unless `rule` is set. */
  bg: string;
  rule?: string;
  dark?: boolean;
};

// TODO(sponsor data): replace with real sponsors; add each sponsor's website as `href`.
const placeholder: Sponsor = { name: "Microsoft", logo: "/imgs/sponsors/Microsoft.webp" };

const LONG_1 =
  "Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis convallis tempus leo eu aenean sed diam urna tempor pulvinar vivamus fringilla lacus nec metus bibendum egestas iaculis massa nisl malesuada lacinia integer nunc posuere ut hendrerit semper vel class aptent taciti sociosqu ad litora torquent per conubia nostra inceptos himenaeos orci varius natoque penatibus et magnis dis";
const LONG_2 =
  "parturient montes nascetur ridiculus mus donec rhoncus eros lobortis nulla molestie mattis scelerisque maximus eget fermentum odio phasellus non purus est efficitur laoreet mauris pharetra vestibulum fusce dictum risus blandit quis suspendisse aliquet nisi sodales consequat magna ante condimentum neque at luctus nibh finibus facilisis dapibus etiam interdum tortor ligula congue sollicitudin erat viverra ac tincidunt nam porta elementum a enim euismod quam t";
const LONG_3 =
  "justo lectus commodo augue arcu dignissim velit aliquam imperdiet mollis nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend turpis fames primis vulputate ornare sagittis vehicula praesent dui felis venenatis ultrices proin libero feugiat tristique accumsan maecenas potenti ultricies habitant morbi senectus netus suscipit auctor curabitur facilisi cubilia curae hac habitasse platea dictumst lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque.";
const PLAT_1 =
  "Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis convallis tempus leo eu aenean sed diam urna tempor pulvinar vivamus fringilla lacus nec metus bibendum egestas iaculis massa nisl malesuada lacinia integer nunc posuere ut hendrerit semper vel class aptent taciti sociosqu ad litora torquent per conubia";
const PLAT_2 =
  "nostra inceptos himenaeos orci varius natoque penatibus et magnis dis parturient montes nascetur ridiculus mus donec rhoncus eros lobortis nulla molestie mattis scelerisque maximus eget fermentum odio phasellus non purus est efficitur laoreet mauris pharetra vestibulum fusce dictum risus blandit quis suspendisse aliquet nisi sodales consequat magna ante condimentum neque at luctus nibh finibus facilisis dapibus etiam interdum tortor ligula congue sollicitudin erat viverra ac tincidunt nam porta elementum a enim euismod quam justo lectus commodo augue arcu dignissim velit aliquam imperdiet mollis nullam volutpat porttitor ullamcorper rutrum gravida.";
const GOLD =
  "Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis convallis tempus leo eu aenean sed diam urna tempor pulvinar vivamus fringilla lacus nec metus bibendum egestas iaculis massa nisl malesuada lacinia integer nunc posuere ut hendrerit semper vel class aptent taciti sociosqu ad litora torquent per conubia nostra inceptos himenaeos orci varius natoque penatibus et magnis dis parturient montes nascetur ridiculus mus donec rhoncus eros lobortis nulla molestie mattis scelerisque maximus eget fermentum odio phasellus non purus est efficitur laoreet mauris pharetra vestibulum fusce dictum risus.";
const SHORT =
  "Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem.";

const wideTiers: Tier[] = [
  { label: "Title Sponsor", sponsor: placeholder, paragraphs: [LONG_1, LONG_2, LONG_3], bg: "#111111", dark: true },
  { label: "Platinum Sponsor", sponsor: placeholder, paragraphs: [PLAT_1, PLAT_2], bg: "#deeefe" },
];

const pairedRows: Tier[][] = [
  [
    { label: "Gold Sponsor", sponsor: placeholder, paragraphs: [GOLD], bg: "#e7dfc4" },
    { label: "Gold Sponsor", sponsor: placeholder, paragraphs: [GOLD], bg: "#e7dfc4" },
  ],
  [
    { label: "Silver Sponsor", sponsor: placeholder, paragraphs: [SHORT], bg: "#d9d9d9" },
    { label: "Bronze Sponsor", sponsor: placeholder, paragraphs: [SHORT], bg: "#e7d4c4" },
  ],
];

const inKind: Sponsor[] = Array.from({ length: 15 }, () => placeholder);

/**
 * Figma "Sponsor card" (499:849): white rounded tile holding a logo.
 * Hover/focus adds a thin grey border and a small arrow in the top-right corner
 * (Figma State=Hover). Renders as a link when the sponsor has an `href`.
 */
function LogoCard({ sponsor, small = false }: { sponsor: Sponsor; small?: boolean }) {
  const classes = `group relative flex items-center justify-center rounded-[0.625rem] border border-transparent bg-white transition-[border-color] duration-200 ease-[cubic-bezier(0,0,0.2,1)] hover:border-[#8a8a8a] focus-visible:border-[#8a8a8a] focus-visible:outline-none ${
    small ? "h-[4.75rem] w-full" : "h-[6.625rem] w-full max-w-[14.375rem]"
  }`;
  const content = (
    <>
      <Image
        alt=""
        aria-hidden="true"
        className="absolute right-[6.09%] top-[14.15%] h-auto w-[0.6875rem] opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
        height={11}
        src="/imgs/ui/sponsor-arrow-grey.svg"
        width={11}
      />
      <Image
        alt={sponsor.name}
        className={`object-cover ${small ? "h-[1.75rem] w-[7.5rem]" : "h-[2.5rem] w-[11.5rem]"}`}
        height={250}
        src={sponsor.logo}
        width={249}
      />
    </>
  );

  if (sponsor.href) {
    return (
      <a className={classes} href={sponsor.href} rel="noreferrer" target="_blank">
        {content}
      </a>
    );
  }
  return <div className={classes}>{content}</div>;
}

/** A tier block: 5px rule, 15px gap, coloured card (Figma "Line 32x" + "Frame 6x"). */
function TierShell({ tier, children }: { tier: Tier; children: React.ReactNode }) {
  return (
    <div className="flex h-full gap-[0.9375rem]">
      <span aria-hidden="true" className="w-[5px] shrink-0" style={{ backgroundColor: tier.rule ?? tier.bg }} />
      <article
        className={`flex-1 p-6 md:p-10 ${tier.dark ? "text-white" : "text-[#111111]"}`}
        style={{ backgroundColor: tier.bg }}
      >
        {children}
      </article>
    </div>
  );
}

function TierHeading({ tier }: { tier: Tier }) {
  return (
    <>
      <LogoCard sponsor={tier.sponsor} />
      <p className="mt-8 font-din text-lg font-medium leading-[1.4]">{tier.label}</p>
      <h3 className="font-din text-[2.5rem] font-medium leading-[1.3]">{tier.sponsor.name}</h3>
    </>
  );
}

/** Figma "Frame 147" (505:4280): "Our sponsors" with tiered sponsor cards. */
export default function SponsorTiers() {
  return (
    <section aria-labelledby="event-sponsors-title" className="mx-auto w-[min(calc(100%-var(--layout-gutter)*2),63.375rem)]" data-header-theme="light">
      <h2
        className="text-center font-din text-[clamp(2.5rem,4.4vw,3.5rem)] font-medium leading-none text-black"
        id="event-sponsors-title"
      >
        Our sponsors
      </h2>

      <div className="mt-12 flex flex-col gap-14 md:mt-[4.5rem]">
        {wideTiers.map((tier) => (
          <TierShell key={tier.label} tier={tier}>
            <div className="flex flex-col gap-8 md:flex-row md:gap-[5.125rem]">
              <div className="md:w-[15.875rem] md:shrink-0">
                <TierHeading tier={tier} />
              </div>
              <div className="flex max-w-[36.125rem] flex-col gap-4">
                {tier.paragraphs.map((paragraph) => (
                  <Text className="leading-[1.35]" key={paragraph.slice(0, 24)}>{paragraph}</Text>
                ))}
              </div>
            </div>
          </TierShell>
        ))}

        {pairedRows.map((row, rowIndex) => (
          <div className="grid gap-14 md:grid-cols-2 md:gap-[1.9375rem]" key={rowIndex}>
            {row.map((tier, index) => (
              <TierShell key={`${tier.label}-${index}`} tier={tier}>
                <TierHeading tier={tier} />
                <div className="mt-6 max-w-[23.875rem]">
                  {tier.paragraphs.map((paragraph) => (
                    <Text className="leading-[1.35]" key={paragraph.slice(0, 24)}>{paragraph}</Text>
                  ))}
                </div>
              </TierShell>
            ))}
          </div>
        ))}

        <div className="md:pl-[0.4375rem]">
          <TierShell tier={{ label: "In-kind sponsors", sponsor: placeholder, paragraphs: [], bg: "#f3f0f0" }}>
            <h3 className="font-din text-lg font-medium leading-[1.4]">In-kind sponsors</h3>
            <Text className="mt-2 leading-[1.35]">{SHORT}</Text>
            <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {inKind.map((sponsor, index) => (
                <li key={index}>
                  <LogoCard small sponsor={sponsor} />
                </li>
              ))}
            </ul>
          </TierShell>
        </div>
      </div>
    </section>
  );
}
