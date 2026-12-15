"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { pickHeroSource } from "@/lib/heroSource";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./HeroVideo.module.css";

const SOURCES = { hevc: "/hero/hero.mov", webm: "/hero/hero.webm" };

const noSubscription = () => () => {};

type Props = {
  alt: string;
  poster: { src: string; width: number; height: number };
};

/**
 * The poster is always in the page. The video is laid over it in the browser only, and the
 * poster is hidden once the video really plays, so a refused autoplay still shows the art.
 */
export function HeroVideo({ alt, poster }: Props) {
  const mounted = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const showVideo = mounted && !reducedMotion && !failed;

  useEffect(() => {
    const video = videoRef.current;
    if (!showVideo || !video) return;
    let active = true;

    function start() {
      const started = video!.play();
      // Old browsers return undefined instead of a promise.
      if (started && typeof started.then === "function") started.catch(handleRejection);
    }

    function handleRejection(error: unknown) {
      if (!active) return;
      // Aborted, not refused: for example, the browser paused a background tab.
      if (error instanceof DOMException && error.name === "AbortError") {
        document.addEventListener("visibilitychange", retryWhenVisible);
      } else {
        setFailed(true);
      }
    }

    function retryWhenVisible() {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", retryWhenVisible);
      start();
    }

    start();
    return () => {
      active = false;
      setPlaying(false);
      document.removeEventListener("visibilitychange", retryWhenVisible);
    };
  }, [showVideo]);

  return (
    <div className={styles.art} style={{ aspectRatio: `${poster.width} / ${poster.height}` }}>
      <div className={styles.glow} />
      <div className={styles.floor} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.media}
        src={poster.src}
        width={poster.width}
        height={poster.height}
        alt={alt}
        fetchPriority="high"
        style={{ opacity: showVideo && playing ? 0 : 1 }}
      />
      {showVideo && (
        <video
          ref={videoRef}
          className={styles.media}
          src={SOURCES[pickHeroSource(navigator.userAgent, navigator.maxTouchPoints)]}
          poster={poster.src}
          preload="auto"
          muted
          playsInline
          loop
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
