"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Plays the CSS animation of its children once, when they scroll into view. Without the script, or
 * when they are already on screen, they just stay as they are: finished.
 */
export function PlayOnView({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState<"waiting" | "running">();

  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) return;
    let waiting = false;
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (isIntersecting) {
          if (waiting) setPlay("running");
          observer.disconnect();
        } else if (!waiting) {
          waiting = true;
          setPlay("waiting");
        }
      },
      // a line on the screen, not a share of the box: zoomed in, the box is taller than the screen
      { rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-play={play}>
      {children}
    </div>
  );
}
