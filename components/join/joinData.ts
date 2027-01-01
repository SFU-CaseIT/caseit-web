/** Copy for the Join the Team page, taken verbatim from Figma ("join-revised", 441:2217). */

export type Portfolio = {
  name: string;
  description: string;
  icon: { src: string; width: number; height: number };
  /** Figma centres the Finance description; the others are left-aligned. */
  centerDescription?: boolean;
};

export const portfolios: Portfolio[] = [
  {
    name: "Competition Execution",
    description:
      "Competition Execution runs the competition itself. The team develops the cases, recruits judges, builds the schedule, and runs competition week events, and works with our team hosts to make sure every university team is supported from arrival to the awards banquet.",
    icon: { src: "/svgs/join/portfolio-competition.svg", width: 63.2686, height: 69.2686 },
  },
  {
    name: "Operations",
    description:
      "Operations runs the logistics behind CaseIT. From hotels and venues to travel, meals, and transportation, the team makes sure every competitor, judge, and guest has a smooth week in Vancouver, so everyone can focus on the competition.",
    icon: { src: "/svgs/join/portfolio-operations.svg", width: 69.2686, height: 80.2686 },
  },
  {
    name: "Marketing",
    description:
      "Marketing shapes how the world sees CaseIT. Through social media, design, our website, and outreach, the team shares the CaseIT story with competitors, sponsors, and the SFU community before, during, and after competition week.",
    icon: { src: "/svgs/join/portfolio-marketing.svg", width: 86.2686, height: 67.2686 },
  },
  {
    name: "Finance",
    description: "Supports a Director within a portfolio.",
    icon: { src: "/svgs/join/portfolio-finance.svg", width: 49.2686, height: 72.2686 },
    centerDescription: true,
  },
];

export type Testimonial = {
  quote: string;
  attribution: string;
  /** Portrait URL. Leave empty to show Figma's black circle placeholder. */
  image?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "“Being a CaseIT Team Host was easily one of my most memorable university experiences.”",
    attribution: "Robert Quan, Team Host 2026",
  },
  {
    quote:
      "“Being a CaseIT Team Host was easily one of my most memorable university experiences.”",
    attribution: "Robert Quan, Team Host 2026",
  },
];

export type Position = {
  title: string;
  description: string;
  /** Description column width at desktop, from Figma. */
  descriptionWidth: number;
};

export const positions: Position[] = [
  {
    title: "Chair",
    description:
      "Leads the organizing committee and sets the overall direction for CaseIT.",
    descriptionWidth: 185,
  },
  {
    title: "Vice-Chair",
    description:
      "Oversees a group of portfolios and keeps planning on track across teams.",
    descriptionWidth: 186,
  },
  {
    title: "Director",
    description:
      "Leads a portfolio and its associates, and owns that portfolio’s deliverables.",
    descriptionWidth: 198,
  },
  {
    title: "Associate",
    description:
      "Works hands-on within a portfolio, supporting directors and learning how a global competition is run.",
    descriptionWidth: 264,
  },
  {
    title: "Team Host",
    description:
      "Guides one visiting university team through competition week as their main point of contact.",
    descriptionWidth: 264,
  },
];

export const eligibility: string[] = [
  "Open to enrolled Simon Fraser University undergraduate students across all faculties",
  "Requires active weekly team meetings, sprint deliverables, and mandatory in-person presence during competition week in February.",
  "No prior case competition experience required for Associate or Team Host positions; cross-functional reliability and initiative are prioritized.",
];

export const applyCopy = {
  headline: "Applications Open Late Summer",
  body: "We hire for the organizing committee in late summer and early fall. Follow us on Instagram and LinkedIn so you hear the moment applications open.",
};

export const instagramUrl = "https://www.instagram.com/caseitsfu/?hl=en";
export const linkedinUrl = "https://www.linkedin.com/company/caseit-mis-case-competition/";
