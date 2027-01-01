"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import Countdown from "@/components/home/Countdown";
import { headingGap } from "@/components/ui/spacing";

type Statistic = {
  label: string;
  count: number;
};

function Connector({ progress, edge = false, end = false }: {
  progress: number;
  edge?: boolean;
  end?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`${edge ? "hidden min-w-20 flex-1 xl:flex" : "hidden md:flex"} items-center ${edge && !end ? "justify-end" : ""}`}
    >
      <span
        className={`flex items-center ${edge ? "w-full max-w-[16.5625rem]" : ""}`}
        style={{ clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)` }}
      >
        <span className={`h-px bg-black ${edge ? "w-full" : "w-[5rem]"}`} />
        <span className={`${end ? "invisible" : ""} h-[1.0625rem] w-[1.0625rem] shrink-0 rounded-full bg-black`} />
      </span>
    </span>
  );
}

export default function StatisticsReveal({ stats }: { stats: Statistic[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
        trigger: element,
        start: "top 80%",
        end: "top 30%",
        onUpdate: (self) => setProgress(self.progress),
        onRefresh: (self) => setProgress(self.progress),
      });
      return () => trigger.kill();
    });

    media.add("(prefers-reduced-motion: reduce)", () => {
      setProgress(1);
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={ref} className={`${headingGap} grid w-full grid-cols-2 items-center justify-items-center gap-x-4 gap-y-10 md:flex md:flex-row md:justify-center md:gap-4`}>
      <Connector progress={progress} edge />
      {stats.map((stat, index) => (
        <div className="flex items-center gap-4 md:gap-4" key={stat.label}>
          <Countdown number={stat.count} label={stat.label} progress={progress} />
          {index < stats.length - 1 && <Connector progress={progress} />}
        </div>
      ))}
      <Connector progress={progress} edge end />
    </div>
  );
}
