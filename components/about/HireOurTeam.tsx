"use client";

import type { PointerEvent } from "react";
import { useState } from "react";
import ProfileCard from "@/components/ui/ProfileCard";
import CursorCapsule from "@/components/ui/CursorCapsule";
import { contentGap, headingGap } from "@/components/ui/spacing";

// Placeholder until real resume URLs are available.
const RESUME_HREF = "about:blank";

const members = [
  { name: "Ananya Singh", role: "Chair", photo: "/imgs/about/hire/ananya-singh.webp" },
  { name: "Angela Lim", role: "Competition", photo: "/imgs/about/hire/angela-lim.webp" },
  { name: "Jessie Lin", role: "Operations", photo: "/imgs/about/hire/jessie-lin.webp" },
  { name: "Marjorie Capitle", role: "Finance", photo: "/imgs/about/hire/marjorie-capitle.webp" },
  { name: "Evelyn Yu", role: "Marketing", photo: "/imgs/about/hire/evelyn-yu.webp" },
  { name: "Request more", role: "All resumes", photo: "/imgs/about/hire/request-more.webp" },
];

export default function HireOurTeam() {
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [label, setLabel] = useState("Open resume");

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  return (
    <div
      className="relative [@media(pointer:fine)]:cursor-none"
      onPointerLeave={() => setPointer(null)}
      onPointerMove={onMove}
    >
      <ul className={`${headingGap} grid ${contentGap} sm:grid-cols-2 lg:grid-cols-3`}>
        {members.map(({ name, role, photo }) => (
          <li
            key={name}
            onPointerEnter={() => setLabel(name === "Request more" ? "Request all" : "Open resume")}
          >
            <ProfileCard
              className="h-full"
              name={name}
              photoSrc={photo}
              resumeHref={RESUME_HREF}
              role={role}
              showCursor={false}
            />
          </li>
        ))}
      </ul>
      <CursorCapsule label={label} position={pointer} />
    </div>
  );
}
