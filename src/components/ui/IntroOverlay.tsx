"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const STORAGE_KEY = "mh_intro_seen";

/**
 * Brief, LCP-safe first-load logo intro (~1.1s total):
 * - Always `pointer-events-none` so interactivity is never blocked
 * - Hero content renders immediately underneath and stays discoverable for LCP
 * - Skipped on repeat visits via sessionStorage and under prefers-reduced-motion
 */
export default function IntroOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);
    const fadeTimer = window.setTimeout(() => setFading(true), 780);
    const hideTimer = window.setTimeout(() => setVisible(false), 1220);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReducedMotion]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[var(--z-intro)] flex items-center justify-center bg-[#09090B]/92 transition-opacity duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        <svg
          width="88"
          height="88"
          viewBox="0 0 88 88"
          fill="none"
          className="intro-mark"
        >
          <rect
            x="4"
            y="4"
            width="80"
            height="80"
            rx="20"
            stroke="#22D3EE"
            strokeWidth="2"
            pathLength="1"
            className="intro-stroke-rect"
          />
          <path
            d="M24 60V28L38 46L52 28V60M64 28V60M52 44H64"
            stroke="#22D3EE"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            className="intro-stroke-letters"
          />
        </svg>
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#A1A1AA]">
          Muhammad Huzaifa
        </span>
      </div>
    </div>
  );
}
