"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./Hero.module.css";

type Props = { mp4: string; webm: string };

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Play only if the visitor hasn't asked for less motion or less data. */
function canPlaySnapshot() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !window.matchMedia(REDUCED_MOTION).matches && !saveData;
}

export function HeroVideo({ mp4, webm }: Props) {
  // On the server (and first paint) this is false, so the image shows first and the video joins after.
  const canPlay = useSyncExternalStore(subscribe, canPlaySnapshot, () => false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  if (!canPlay || failed) return null;

  const togglePlayback = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  // The last <source> fires "error" once every source has failed.
  const sources = [webm && { src: webm, type: "video/webm" }, mp4 && { src: mp4, type: "video/mp4" }].filter(
    (s): s is { src: string; type: string } => Boolean(s),
  );

  return (
    <>
      <video
        ref={video}
        className={styles.video}
        data-visible={visible}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onPlaying={() => setVisible(true)}
      >
        {sources.map((s, i) => (
          <source
            key={s.src}
            src={s.src}
            type={s.type}
            onError={i === sources.length - 1 ? () => setFailed(true) : undefined}
          />
        ))}
      </video>
      {visible && (
        <button type="button" className={styles.videoToggle} onClick={togglePlayback} aria-pressed={paused}>
          {paused ? (
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />
            </svg>
          )}
          <span className="visually-hidden">Pause background video</span>
        </button>
      )}
    </>
  );
}
