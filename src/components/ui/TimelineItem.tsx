"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";

interface TimelineItemProps {
  children: ReactNode;
  index: number;
  highlight?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function TimelineRail() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <m.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.65, ease: EASE }}
      style={{ transformOrigin: "top" }}
      className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-[var(--accent)]/65 via-[var(--border)] to-[var(--border)] sm:left-[9px]"
    />
  );
}

export default function TimelineItem({
  children,
  index,
  highlight = false,
}: TimelineItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const delay = Math.min(index, 5) * 0.045;

  return (
    <m.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, delay, ease: EASE }}
      className="relative"
    >
      <span
        aria-hidden="true"
        className={`absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg)] sm:-left-[28px] ${
          highlight ? "bg-[var(--accent)]" : "bg-[var(--text-muted)]"
        }`}
      >
        {!prefersReducedMotion && highlight && (
          <m.span
            initial={{ scale: 1, opacity: 0.7 }}
            whileInView={{ scale: 2.3, opacity: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, delay: delay + 0.15, ease: EASE }}
            className="absolute inset-0 rounded-full bg-[var(--accent)]"
          />
        )}
      </span>
      {children}
    </m.div>
  );
}
