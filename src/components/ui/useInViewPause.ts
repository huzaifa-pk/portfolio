"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether a section/element is off-screen OR the browser tab is hidden.
 * Pair with `data-paused={paused ? "true" : "false"}` so infinite CSS keyframe
 * animations consume zero GPU cycles when not visible.
 */
export function useInViewPause(ref: RefObject<HTMLElement | null>): boolean {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let inView = true;
    const sync = () => setPaused(!inView || document.hidden);

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        sync();
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref]);

  return paused;
}
