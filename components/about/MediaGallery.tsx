import Image from "next/image";

const years = [2026, 2025, 2024, 2023] as const;

export default function MediaGallery() {
  return (
    <div className="mx-auto mt-12 grid max-w-[65rem] grid-cols-2 gap-2 md:mt-[4.5rem] md:gap-4">
      {years.map((year) => (
        <article
          className="relative aspect-[512/353] overflow-hidden bg-[#111111] text-white"
          key={year}
        >
          <Image
            alt=""
            className="object-cover"
            fill
            sizes="(min-width: 1088px) 32rem, 50vw"
            src={`/imgs/mediaGallery/Gallery${year}.webp`}
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
            <h3 className="font-din text-[2rem] font-medium md:text-[3.5rem]">{year}</h3>
            <p className="font-dinText text-sm md:text-base">Album coming soon</p>
          </div>
        </article>
      ))}
    </div>
  );
}
