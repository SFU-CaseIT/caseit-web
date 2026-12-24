import FadeIn from "@/components/animations/FadeIn";

export default function EventHero() {
  return (
    <section className="mx-auto w-[min(calc(100%-var(--layout-gutter)*2),69.3125rem)] text-white">
      <FadeIn>
        <h1 className="font-din text-[clamp(2.5rem,4.4vw,3.5rem)] font-medium leading-none">
          CaseIT 2027
        </h1>
        <p className="mt-[1.125rem] max-w-[28.0625rem] font-dinText text-xl leading-[1.3] md:text-2xl">
          Everything you need for competition week, February 14–19, 2027.
        </p>
      </FadeIn>
    </section>
  );
}
