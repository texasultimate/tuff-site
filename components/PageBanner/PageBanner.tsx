import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { BannerImage } from "@/lib/content";
import styles from "./PageBanner.module.css";

type Props = {
  title: string;
  image: BannerImage;
  /** Text under the title (intro, dates, buttons). */
  children?: ReactNode;
  /** Fade the photo into a dark section directly below (e.g. History's stat strip). */
  blendBottom?: boolean;
};

/**
 * Dark page header with a photo on the right. The left side, where the text
 * sits, stays dark and fades into the photo so the text is always readable.
 */
export function PageBanner({ title, image, children, blendBottom = false }: Props) {
  const focus = {
    "--focal": image.focalPoint ?? "center",
    "--focal-mobile": image.focalPointMobile ?? image.focalPoint ?? "center",
    "--media-width": `${image.width ?? 65}%`,
    "--fade": `${image.fade ?? 100}%`,
    "--zoom": image.zoom ?? 1,
    "--zoom-origin": image.zoomOrigin ?? image.focalPoint ?? "center",
  } as CSSProperties;

  return (
    <header
      className={`${styles.banner} on-dark`}
      style={
        image.height !== undefined
          ? ({
              "--banner-height": typeof image.height === "number" ? `${image.height}rem` : image.height,
            } as CSSProperties)
          : undefined
      }
      data-fade-from={image.fadeFrom === "bottom" ? "bottom" : undefined}
      data-blend-bottom={blendBottom || undefined}
      data-fit={image.fit === "contain" ? "contain" : undefined}
      data-title-only={children ? undefined : true}
    >
      <div className={styles.media} style={focus}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          fetchPriority="high"
          sizes={image.fit === "contain" ? "(max-width: 760px) 100vw, 80vw" : `(max-width: 760px) 100vw, ${image.width ?? 65}vw`}
          className={styles.image}
        />
      </div>
      <div className={`container ${styles.content}`}>
        <p className="eyebrow">Texas Men&apos;s Ultimate</p>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </div>
    </header>
  );
}
