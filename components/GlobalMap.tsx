import Image from "next/image";

type GlobalMapProps = {
  className?: string;
  alt?: string;
};

export default function GlobalMap({
  className,
  alt = "Dotted world map showing CaseIT participants from around the world",
}: GlobalMapProps) {
  return (
    <Image
      alt={alt}
      className={className}
      height={503}
      sizes="(min-width: 48rem) 80vw, 90vw"
      src="/svgs/about/world-map.svg"
      width={928}
    />
  );
}
