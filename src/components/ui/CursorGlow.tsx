"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * Subtle desktop-only radial glow following the cursor.
 * GPU-friendly (transform only), hidden on touch devices & reduced motion.
 */
export default function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!isFinePointer) return;

    setEnabled(true);
    const handleMove = (event: MouseEvent) => {
      rawX.set(event.clientX - 220);
      rawY.set(event.clientY - 220);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [prefersReducedMotion, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{ x, y }}
        className="h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.08)_0%,rgba(139,92,246,0.05)_38%,transparent_70%)]"
      />
    </div>
  );
}
