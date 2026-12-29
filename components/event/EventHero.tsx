import FadeIn from "@/components/animations/FadeIn";

export default function EventHero() {
  return (
    <section className="site-container max-w-[68.25rem] text-white">
      <FadeIn>
        <h1 className="page-hero-title">
          CaseIT 2027
        </h1>
        <p className="page-hero-description max-w-[28.0625rem]">
          Everything you need for competition week, February 14–19, 2027.
        </p>
      </FadeIn>
    </section>
  );
}
