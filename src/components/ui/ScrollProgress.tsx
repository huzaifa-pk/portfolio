"use client";

import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Thin cyan-to-purple top scroll progress bar (transform scaleX only) */
export default function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-progress)] h-[2px] bg-gradient-to-r from-[#22D3EE] to-[#A855F7]"
    />
  );
}
