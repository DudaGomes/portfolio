"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/types";
import { creativeHref, homeHref, SECTION_IDS, type Locale, type SectionId } from "@/i18n/config";
import { activeSection } from "@/lib/scroll";
import styles from "./PillNav.module.css";

function measureSections() {
  return SECTION_IDS.flatMap((id) => {
    const section = document.getElementById(id);
    return section ? [{ id, top: section.getBoundingClientRect().top + window.scrollY }] : [];
  });
}

/** The section being viewed, or null until the page has been measured in the browser. */
function useScrollSpy(enabled: boolean): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(activeSection(measureSections(), window.scrollY, window.innerHeight));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
    };
  }, [enabled]);

  return active;
}

export function PillNav({
  locale,
  labels,
  page,
  locales,
}: {
  locale: Locale;
  labels: Dictionary["nav"];
  page: "home" | "creative";
  locales: Locale[];
}) {
  const onHome = page === "home";
  const measured = useScrollSpy(onHome);
  const active = measured ?? "home";
  const activeLink = useRef<HTMLAnchorElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!measured) return;
    let mounted = true;
    const placeThumb = () => {
      const link = activeLink.current;
      if (!mounted || !link || !thumb.current) return;
      const { offsetLeft, offsetWidth } = link;
      const { style } = thumb.current;
      // the stylesheet hides the thumb until here, so its first placement never animates
      style.display = "block";
      style.width = `${offsetWidth}px`;
      // a link hidden at this screen width has no position: shrink where the thumb already is
      if (offsetWidth > 0) style.transform = `translateX(${offsetLeft}px)`;
    };

    placeThumb();
    window.addEventListener("resize", placeThumb);
    document.fonts?.ready.then(placeThumb);
    return () => {
      mounted = false;
      window.removeEventListener("resize", placeThumb);
    };
  }, [measured]);

  return (
    <div className={styles.pillnav}>
      <nav
        className={styles.pill}
        aria-label={labels.sections}
        data-measured={measured !== null}
      >
        {measured && <span ref={thumb} className={styles.thumb} data-thumb />}
        {SECTION_IDS.map((id) => {
          const current = onHome && id === active;
          return (
            <a
              key={id}
              ref={current ? activeLink : undefined}
              href={onHome ? `#${id}` : homeHref(locale, id)}
              aria-current={current ? "location" : undefined}
              data-section={id}
            >
              {labels[id]}
            </a>
          );
        })}
      </nav>
      {locales.length > 1 && (
        <div className={`${styles.pill} ${styles.lang}`} role="group" aria-label={labels.language}>
          {/* plain links: the language lives in the root layout, so switching needs a full load */}
          {locales.map((l) => (
            <a
              key={l}
              href={onHome ? homeHref(l, active) : creativeHref(l)}
              aria-current={l === locale ? "true" : undefined}
            >
              {l.toUpperCase()}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
