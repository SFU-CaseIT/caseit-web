import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./NetworkDecoration.module.css";

type Placement = {
  left: string;
  top: string;
  width: string;
  rotation: number;
};

type Crop = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Graphic = Placement & {
  mobile?: Partial<Placement>;
  opacity?: number;
  loading?: "eager" | "lazy";
  flipX?: boolean;
  flipY?: boolean;
  crop?: Crop;
};

type GraphicStyle = CSSProperties & Record<`--${string}`, string | number>;

const sourceAspect = 1592 / 913;

function transformedBounds(rotation: number) {
  const angle = (rotation * Math.PI) / 180;
  const cosine = Math.abs(Math.cos(angle));
  const sine = Math.abs(Math.sin(angle));
  const width = cosine + sine / sourceAspect;
  const height = sine + cosine / sourceAspect;
  const corners = [
    { x: 0, y: 0 },
    { x: Math.cos(angle), y: Math.sin(angle) },
    {
      x: (-Math.sin(angle)) / sourceAspect,
      y: (Math.cos(angle)) / sourceAspect,
    },
    {
      x: Math.cos(angle) - Math.sin(angle) / sourceAspect,
      y: Math.sin(angle) + Math.cos(angle) / sourceAspect,
    },
  ];

  return {
    width,
    height,
    left: Math.min(...corners.map((corner) => corner.x)),
    top: Math.min(...corners.map((corner) => corner.y)),
  };
}

export default function NetworkDecoration({ graphics }: { graphics: Graphic[] }) {
  return (
    <div aria-hidden="true" className={styles.decoration}>
      {graphics.map((graphic, index) => {
        const mobile = { ...graphic, ...graphic.mobile };
        const crop = graphic.crop ?? { x: 0, y: 0, width: 100, height: 100 };
        const cropValues = [crop.x, crop.y, crop.width, crop.height];
        if (
          !cropValues.every((value) => Number.isFinite(value) && value >= 0) ||
          crop.width <= 0 ||
          crop.height <= 0 ||
          crop.x + crop.width > 100 ||
          crop.y + crop.height > 100
        ) {
          throw new Error(
            `Network graphic ${index + 1} crop must use percentages from 0 to 100 and stay inside the image.`,
          );
        }

        const mobileBounds = transformedBounds(mobile.rotation);
        const desktopBounds = transformedBounds(graphic.rotation);
        const mobileStyle = {
          width: mobileBounds.width * (crop.width / 100),
          height: mobileBounds.height * (crop.height / 100),
        };
        const desktopStyle = {
          width: desktopBounds.width * (crop.width / 100),
          height: desktopBounds.height * (crop.height / 100),
        };
        const style: GraphicStyle = {
          "--left": mobile.left,
          "--top": mobile.top,
          "--width": mobile.width,
          "--rotation": `${mobile.rotation}deg`,
          "--frame-width": mobileStyle.width,
          "--frame-aspect": mobileStyle.width / mobileStyle.height,
          "--source-left": mobileBounds.left + mobileBounds.width * (crop.x / 100),
          "--source-top": mobileBounds.top + mobileBounds.height * (crop.y / 100),
          "--desktop-left": graphic.left,
          "--desktop-top": graphic.top,
          "--desktop-width": graphic.width,
          "--desktop-rotation": `${graphic.rotation}deg`,
          "--desktop-frame-width": desktopStyle.width,
          "--desktop-frame-aspect": desktopStyle.width / desktopStyle.height,
          "--desktop-source-left": desktopBounds.left + desktopBounds.width * (crop.x / 100),
          "--desktop-source-top": desktopBounds.top + desktopBounds.height * (crop.y / 100),
          opacity: graphic.opacity,
        };

        return (
          <div key={index} className={styles.graphic} style={style}>
            <div
              className={styles.source}
            >
              <Image
                alt=""
                className={styles.image}
                height={913}
                loading={graphic.loading}
                priority={graphic.loading === "eager"}
                sizes={`(min-width: 48rem) ${graphic.width}, ${mobile.width}`}
                src="/imgs/network-graph.webp"
                style={{
                  transform: `scale(${graphic.flipX ? -1 : 1}, ${graphic.flipY ? -1 : 1})`,
                }}
                width={1592}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
