"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content/types";
import { scrollProgress } from "@/lib/scroll";
import styles from "./ProjectShowcase.module.css";

/** When the project is pinned and its screenshot scrolls. The stylesheets use the same query. */
export const SHOWCASE_QUERY =
  "(min-width: 901px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

type Props = {
  project: Dictionary["work"]["projects"][number];
  counter: string;
  link: { url: string; host: string };
  shot: { src: string; width: number; height: number };
  labels: Pick<Dictionary["work"], "resultLabel" | "visit" | "scrollHint">;
};

/** One project. The layout is all CSS; the script only moves the screenshot inside its frame. */
export function ProjectShowcase({ project, counter, link, shot, labels }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const screen = screenRef.current;
    const image = imageRef.current;
    if (!section || !screen || !image) return;

    const showcase = window.matchMedia(SHOWCASE_QUERY);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!showcase.matches) {
        image.style.transform = "";
        return;
      }
      const { top, height } = section.getBoundingClientRect();
      const progress = scrollProgress(top, height, window.innerHeight);
      const hidden = image.offsetHeight - screen.offsetHeight;
      image.style.transform = `translateY(${-progress * hidden}px)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    showcase.addEventListener("change", schedule);
    image.addEventListener("load", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      showcase.removeEventListener("change", schedule);
      image.removeEventListener("load", schedule);
    };
  }, []);

  return (
    <article ref={sectionRef} className={styles.project}>
      <div className={styles.pinned}>
        <div>
          <div className={styles.counter}>{counter}</div>
          <h3 className={styles.name}>{project.name}</h3>
          <p className={styles.kind}>{project.kind}</p>
          <dl className={styles.story}>
            <div>
              <dt>{project.challengeLabel}</dt>
              <dd>{project.challenge}</dd>
            </div>
            <div>
              <dt>{project.builtLabel}</dt>
              <dd>{project.built}</dd>
            </div>
          </dl>
          <div className={styles.result}>
            <span className={styles.resultLabel}>{labels.resultLabel}</span>
            <p>{project.result}</p>
          </div>
          <ul className={styles.tags}>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <a className={styles.visit} href={link.url} target="_blank" rel="noopener noreferrer">
            {labels.visit}
          </a>
        </div>
        <div>
          <div className={styles.browser}>
            <div className={styles.bar}>
              <i />
              <i />
              <i />
              <div className={styles.url}>{link.host}</div>
            </div>
            <div ref={screenRef} className={styles.screen}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imageRef}
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={project.shotAlt}
                loading="lazy"
              />
            </div>
          </div>
          <div className={styles.hint}>{labels.scrollHint}</div>
        </div>
      </div>
    </article>
  );
}
