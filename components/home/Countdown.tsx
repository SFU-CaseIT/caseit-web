"use client";

type CountdownProps = {
  number: number;
  label: string;
  /** 0–1 scroll progress driving the count. */
  progress: number;
};

export default function Countdown({ number, label, progress }: CountdownProps) {
  const easedProgress = 1 - (1 - progress) ** 3;
  const count = Math.floor(number * easedProgress);

  return (
    <div className="flex min-w-0 flex-col items-center text-center text-black">
      <span className="font-din text-[clamp(4rem,8vw,6rem)] font-medium leading-none tracking-[0em]">
        <span className="sr-only">{String(number).padStart(2, "0")}</span>
        <span aria-hidden="true">{String(count).padStart(2, "0")}</span>
      </span>
      <span className="mt-4 font-dinText text-[1rem] font-normal leading-none tracking-[0em]">
        {label}
      </span>
    </div>
  );
}
