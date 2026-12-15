"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./RotatingWord.module.css";

const INTERVAL_MS = 2200;

/** Decorative: the parent heading carries the full sentence for assistive tech. */
export function RotatingWord({ words }: { words: string[] }) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [reducedMotion, words.length]);

  const active = reducedMotion ? 0 : index;
  const previous = (active - 1 + words.length) % words.length;
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className={styles.rot} aria-hidden="true">
      <span className={styles.sizer} data-rot-sizer aria-hidden="true">
        {longest}
      </span>
      {words.map((word, i) => (
        <span
          key={word}
          className={`${styles.word} ${i === previous ? styles.leaving : ""}`}
          data-active={i === active}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
