"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";

/*
 * Figma: components / "OC image" (504:3576)  Image=1 | Image2
 * 584×276 (ratio ≈ 2.116) image with a 23px red round chevron button, vertically centred:
 *   Image=1  → "next" button at the right (13px from the edge)
 *   Image2   → "previous" button at the left (20px from the edge), the same chevron mirrored
 * Click swaps the image (prototype: ON_CLICK → CHANGE_TO). Generalised to N images: "previous"
 * shows when not on the first image, "next" when not on the last. Images cross-fade 200ms
 * ease-out. Square corners, as in Figma.
 */

export type OcImage = { src: string; alt: string };

type OcImageCarouselProps = {
  images: OcImage[];
  /** CSS aspect ratio; Figma uses 584 / 276 (also 515 / 243 in the about rows). */
  aspectRatio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

function Chevron({ direction, onClick, label }: { direction: "next" | "prev"; onClick: () => void; label: string }) {
  return (
    <button
      aria-label={label}
      className={clsx(
        "absolute top-1/2 z-10 grid size-[23px] -translate-y-1/2 place-items-center rounded-full transition-transform duration-200 ease-[cubic-bezier(0,0,0.2,1)] hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        direction === "next" ? "right-[13px]" : "left-[20px] rotate-180",
      )}
      onClick={onClick}
      type="button"
    >
      <Image alt="" aria-hidden="true" height={23} src="/imgs/ui/carousel-next.svg" width={23} />
    </button>
  );
}

export default function OcImageCarousel({
  images,
  aspectRatio = "584 / 276",
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
}: OcImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const last = images.length - 1;

  return (
    <div className={clsx("relative w-full overflow-hidden bg-[#d9d9d9]", className)} style={{ aspectRatio }}>
      {images.map((image, i) => (
        <Image
          alt={image.alt}
          aria-hidden={i !== index}
          className={clsx(
            "object-cover transition-opacity duration-200 ease-[cubic-bezier(0,0,0.2,1)]",
            i === index ? "opacity-100" : "opacity-0",
          )}
          fill
          key={image.src + i}
          priority={priority && i === 0}
          sizes={sizes}
          src={image.src}
        />
      ))}
      {index > 0 && <Chevron direction="prev" label="Previous photo" onClick={() => setIndex(index - 1)} />}
      {index < last && <Chevron direction="next" label="Next photo" onClick={() => setIndex(index + 1)} />}
    </div>
  );
}
