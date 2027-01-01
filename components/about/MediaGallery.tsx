import Image from "next/image";
import { headingGap } from "@/components/ui/spacing";
import { textStyles } from "@/components/ui/typography";

const albums = [
  { year: 2026, href: "https://1sfu-my.sharepoint.com/:f:/g/personal/caseit_sfu_ca/IgB_53eTNPc6RbvXhPQTTDocAbWtvMrMuAo22Ip5tANl0Ik?e=Bh07dJ" },
  { year: 2025, href: "https://drive.google.com/drive/folders/1YBMOiPQKSlQJ_oMKAzQEBMLCwVegd6zL?usp=share_link" },
  { year: 2024, href: "https://drive.google.com/drive/folders/1mkOBqwmWtPPuD7FvBlQuO974As3zuGAS" },
  { year: 2023, href: "https://drive.google.com/drive/folders/1sQN0nbYxtVjIZSS8N6av0U4XZWtdVPJJ" },
] as const;

export default function MediaGallery() {
  return (
    <div className={`${headingGap} mx-auto grid max-w-[65rem] grid-cols-2 gap-2 md:gap-4`}>
      {albums.map(({ year, href }) => (
        <article key={year}>
          <a
            aria-label={`View the ${year} photo album (opens in a new tab)`}
            className="group relative block aspect-[512/353] overflow-hidden bg-ink text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            href={href}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Image
              alt=""
              className="object-cover transition-transform duration-200 motion-reduce:transition-none group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
              fill
              sizes="(min-width: 1088px) 32rem, 50vw"
              src={`/imgs/mediaGallery/Gallery${year}.webp`}
            />
            <div className="absolute inset-0 bg-black/55 transition-colors duration-200 motion-reduce:transition-none group-hover:bg-black/45 group-focus-visible:bg-black/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
              <h3 className={textStyles["display-lg"]}>{year}</h3>
              <p className="font-dinText text-sm md:text-base">View album <span aria-hidden="true">↗</span></p>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}
