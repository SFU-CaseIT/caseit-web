"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";

type Member = {
  name: string;
  role: string;
  photo: string;
  /** Resume URL. No URLs are in Figma yet; cards without one are not links. */
  href?: string;
  /** Text in the cursor pill. Defaults to "Open resume". */
  cursorLabel?: string;
};

const members: Member[] = [
  { name: "Ananya Singh", role: "Chair", photo: "/imgs/about/hire/ananya-singh.png" },
  { name: "Angela Lim", role: "Competition", photo: "/imgs/about/hire/angela-lim.png" },
  { name: "Jessie Lin", role: "Operations", photo: "/imgs/about/hire/jessie-lin.png" },
  { name: "Marjorie Capitle", role: "Finance", photo: "/imgs/about/hire/marjorie-capitle.png" },
  { name: "Evelyn Yu", role: "Marketing", photo: "/imgs/about/hire/evelyn-yu.png" },
  {
    name: "Request more",
    role: "All resumes",
    photo: "/imgs/about/hire/request-more.png",
  },
];

function ArrowUpRight() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" className="block h-[0.6875rem] w-3 shrink-0 overflow-visible" height={12.3029} src="/svgs/about/open-resume-arrow.svg" width={13.2568} />
  );
}

/**
 * Figma annotation on the hovered card: "animate gradient and cursor becomes
 * link to resume". On hover the brand gradient wipes down over the card and
 * an "Open resume" pill follows the pointer (fine pointers only).
 */
function MemberCard({ member }: { member: Member }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const showPill = Boolean(member.href);

  const movePill = (event: MouseEvent) => {
    const card = cardRef.current;
    const pill = pillRef.current;
    if (!card || !pill) return;
    const rect = card.getBoundingClientRect();
    pill.style.transform = `translate(${event.clientX - rect.left}px, ${event.clientY - rect.top}px)`;
  };

  const body = (
    <div
      className={`relative flex h-full flex-col items-center gap-14 rounded-xl bg-[#111111] px-6 py-10 text-center text-white md:gap-20 md:px-10 md:py-14 ${
        showPill ? "[@media(pointer:fine)]:cursor-none" : ""
      }`}
      onMouseEnter={(event) => {
        setHovered(true);
        movePill(event);
      }}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={movePill}
      ref={cardRef}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] transition-[clip-path] duration-500 ease-[cubic-bezier(0,0,0.2,1)]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #000000 0%, var(--caseit-red) 57.47%, var(--caseit-rose) 114.94%)",
          clipPath: hovered ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
        }}
      />
      <Image
        alt=""
        className="relative size-[9.5rem] rounded-full md:size-[11.625rem]"
        height={186}
        src={member.photo}
        width={186}
      />
      <div className="relative flex flex-col items-center gap-3.5">
        <h3 className="whitespace-nowrap font-din text-[1.75rem] font-medium leading-none md:text-[2rem]">
          {member.name}
        </h3>
        <p className="font-dinText text-xl leading-none md:text-2xl">{member.role}</p>
      </div>
      {showPill && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(pointer:fine)]:block"
          ref={pillRef}
        >
          <span
            className={`flex items-center gap-3 whitespace-nowrap rounded-full bg-[#111111] px-[1.625rem] py-3 font-dinText text-2xl leading-none text-white transition-opacity duration-150 ease-[cubic-bezier(0,0,0.2,1)] ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          >
            {member.cursorLabel ?? "Open resume"}
            <ArrowUpRight />
          </span>
        </span>
      )}
    </div>
  );

  if (!member.href) return body;

  const external = /^https?:/.test(member.href);
  return (
    <Link
      aria-label={`${member.cursorLabel ?? "Open resume"}: ${member.name}, ${member.role}`}
      className="block h-full rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-redDark"
      href={member.href}
      {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
    >
      {body}
    </Link>
  );
}

export default function HireOurTeam() {
  return (
    <ul className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-[4.5rem] lg:grid-cols-3">
      {members.map((member) => (
        <li key={member.name}>
          <MemberCard member={member} />
        </li>
      ))}
    </ul>
  );
}
