import Image from "next/image";
import type { CSSProperties } from "react";
import type { SiteContent } from "@/lib/content";
import { HeroVideo } from "./HeroVideo";
import styles from "./Hero.module.css";

type Props = {
  hero: SiteContent["hero"];
  /** id of the section "Learn more" scrolls to */
  nextSectionId: string;
};

export function Hero({ hero, nextSectionId }: Props) {
  return (
    <section className={`${styles.hero} on-dark`} aria-labelledby="hero-heading">
      <div className={styles.media}>
        {/* The image is always rendered: it's the first thing to paint and the fallback if video can't play. */}
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className={styles.image}
          style={
            {
              "--focal": hero.image.focalPoint,
              "--focal-mobile": hero.image.focalPointMobile ?? hero.image.focalPoint,
            } as CSSProperties
          }
        />
        {hero.media === "video" && <HeroVideo mp4={hero.video.mp4} webm={hero.video.webm} />}
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      {/* When this scrolls under the nav, the nav turns solid. */}
      <div className={styles.navSentinel} data-nav-sentinel aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.panel}>
          <div className={styles.panelInner}>
            <h1 id="hero-heading" className={styles.headline}>
              {hero.headline}
            </h1>
            <p className={styles.subtext}>{hero.subtext}</p>
            <a href={`#${nextSectionId}`} className="button">
              {hero.buttonLabel}
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 4v15m0 0-6-6m6 6 6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
