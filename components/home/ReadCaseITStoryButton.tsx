import Link from "next/link";

export default function ReadCaseITStoryButton() {
  return (
    <Link
      className="caseit-story-link relative inline-flex min-h-[2.25rem] items-center justify-center gap-2 font-dinText text-[1.75rem] font-medium leading-none text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
      href="/about"
    >
      <span>Read the CaseIT Story</span>
      <svg
        aria-hidden="true"
        className="caseit-story-link-arrow h-[1.25rem] w-[1.25rem] transition-transform duration-200 motion-reduce:transition-none"
        fill="none"
        viewBox="0 0 16 16"
      >
        <path
          d="M2 8h11m-4-5 5 5-5 5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.3"
        />
      </svg>
    </Link>
  );
}
