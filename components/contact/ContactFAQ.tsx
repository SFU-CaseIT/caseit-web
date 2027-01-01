import { Text } from "@/components/ui/typography";
import SectionHeading from "@/components/ui/SectionHeading";
import { contentGap, headingGap } from "@/components/ui/spacing";

// Copy from Figma "contact-revised" Frame 129 (505:4005).
const faqs = [
  {
    question: "How do I join the CaseIT team?",
    answer:
      "Applications open in September. Follow @caseitsfu on Instagram for announcements and role details.",
  },
  {
    question: "How can my school compete?",
    answer:
      "Have a faculty representative contact CaseIT directly to express interest and complete the application.",
  },
  {
    question: "How long is competition week?",
    answer:
      "CaseIT runs across six days, from ReadyForIT kickoff through the closing Awards Banquet.",
  },
];

export default function ContactFAQ() {
  return (
    <section aria-labelledby="contact-faq-title" className="text-ink">
      <SectionHeading id="contact-faq-title">
        Frequently Asked Questions
      </SectionHeading>
      <ul className={`${headingGap} flex flex-col ${contentGap}`}>
        {faqs.map((faq) => (
          <li
            className="flex min-h-[6.25rem] items-stretch border border-l-[6px] border-pink-200 border-l-[#be3b35] bg-white pl-5 md:pl-[1.625rem]"
            key={faq.question}
          >
            <div className="flex min-w-0 max-w-[45rem] flex-col justify-center gap-[9px] py-5 pr-5 md:py-[1.5625rem]">
              <h3 className="font-din text-xl font-medium leading-[1.2] md:text-2xl">
                {faq.question}
              </h3>
              <Text className="leading-[1.3]">{faq.answer}</Text>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
