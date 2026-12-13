import Image from "next/image";
import FadeIn from "@/components/animations/FadeIn";

type Detail = {
  title: string;
  text: string;
  icon: React.ReactNode;
};

/** Figma 296:1326/296:1327: red rounded block with a white band on top. */
function DatesIcon() {
  return (
    <div aria-hidden="true" className="relative h-[72px] w-[81px] overflow-hidden rounded-lg bg-[#be3b35]">
      <div className="absolute inset-x-0 top-0 h-5 bg-white" />
    </div>
  );
}

const details: Detail[] = [
  { title: "Dates", text: "February 15-19", icon: <DatesIcon /> },
  {
    title: "Location",
    text: "Vancouver, BC",
    icon: (
      <Image alt="" aria-hidden="true" height={80} src="/images/event/location-icon.svg" width={82} />
    ),
  },
  {
    title: "Iteration",
    text: "23rd",
    icon: (
      <Image alt="" aria-hidden="true" height={64} src="/images/event/iteration-icon.svg" width={76} />
    ),
  },
];

/** Figma frame "Frame 4" (296:534): page title, intro and three key-fact cards. */
export default function EventHero() {
  return (
    <section className="mx-auto w-[min(calc(100%-var(--layout-gutter)*2),69.3125rem)] text-white">
      <FadeIn>
        <h1 className="font-din text-[clamp(2.5rem,4.4vw,3.5rem)] font-medium leading-none">
          CaseIT 2027
        </h1>
        <p className="mt-[1.125rem] max-w-[28.0625rem] font-dinText text-xl leading-[1.3] md:text-2xl">
          Everything you need for competition week, February 15-19, 2027.
        </p>
      </FadeIn>

      <ul className="mt-10 grid gap-4 md:mt-[4.0625rem] sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
        {details.map((detail) => (
          <li key={detail.title}>
            <FadeIn>
              <article className="flex min-h-[7.5rem] items-center gap-6 bg-[#111111] px-6 py-6 sm:h-[10.625rem] xl:gap-[clamp(1rem,2vw,1.6rem)] xl:px-[clamp(1rem,2vw,1.75rem)]">
                <div className="flex w-[5.125rem] shrink-0 items-center justify-center">
                  {detail.icon}
                </div>
                <div>
                  <h2 className="font-din text-[1.75rem] font-medium leading-none md:text-[2rem]">
                    {detail.title}
                  </h2>
                  <p className="mt-2 whitespace-nowrap font-dinText text-xl leading-none md:text-2xl">
                    {detail.text}
                  </p>
                </div>
              </article>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
