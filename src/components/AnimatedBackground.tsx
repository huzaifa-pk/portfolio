"use client";

import { useEffect, useState } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { scrollY } = useScroll();
  const driftSlow = useTransform(scrollY, [0, 1400], [0, -90]);
  const driftMid = useTransform(scrollY, [0, 1400], [0, 48]);
  const driftFast = useTransform(scrollY, [0, 1400], [0, 82]);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div
      aria-hidden="true"
      data-paused={paused || prefersReducedMotion ? "true" : "false"}
      className="pointer-events-none fixed inset-0 z-[var(--z-bg)] overflow-hidden bg-[var(--bg)]"
    >
      {/* Pre-blurred radial gradient orbs (zero runtime filter: blur, transform only) */}
      <m.div
        style={prefersReducedMotion ? undefined : { y: driftSlow }}
        className="absolute inset-0"
      >
        <div
          className="bg-orb-1 absolute -left-[16%] -top-[18%] h-[840px] w-[840px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(34, 211, 238, 0.27) 0%, rgba(34, 211, 238, 0.08) 38%, transparent 70%)",
          }}
        />
      </m.div>

      <m.div
        style={prefersReducedMotion ? undefined : { y: driftMid }}
        className="absolute inset-0"
      >
        <div
          className="bg-orb-3 absolute left-[24%] top-[18%] h-[760px] w-[760px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.26) 0%, rgba(168, 85, 247, 0.11) 42%, transparent 72%)",
          }}
        />
      </m.div>

      <m.div
        style={prefersReducedMotion ? undefined : { y: driftFast }}
        className="absolute inset-0"
      >
        <div
          className="bg-orb-2 absolute -bottom-[20%] -right-[14%] h-[880px] w-[880px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 85, 247, 0.28) 0%, rgba(168, 85, 247, 0.08) 40%, transparent 70%)",
          }}
        />
      </m.div>

      {/* Static subtle grid + faint noise texture (~3.5% opacity) */}
      <div className="ambient-grid-texture fixed inset-0" />
    </div>
  );
}
