"use client";

import { useEffect } from "react";

/**
 * Turns on-page motion on once the page has loaded, so arriving with a hash lands directly and only
 * later in-page jumps animate. globals.css and the nav's thumb key off the attribute. Next.js reads
 * it too, to jump instead of smooth-scroll when changing pages.
 */
export function SmoothScroll() {
  useEffect(() => {
    const enable = () => {
      document.documentElement.dataset.scrollBehavior = "smooth";
    };
    if (document.readyState === "complete") {
      enable();
      return;
    }
    window.addEventListener("load", enable);
    return () => window.removeEventListener("load", enable);
  }, []);

  return null;
}
