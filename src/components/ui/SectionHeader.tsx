"use client";

import { m, useReducedMotion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
      <div className="space-y-2">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          {eyebrow}
        </p>
        <div className="overflow-hidden">
          <m.h2
            initial={prefersReducedMotion ? false : { y: "100%", opacity: 0.001 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.56, ease: EASE }}
            className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[40px]"
          >
            {title}
          </m.h2>
        </div>
        <m.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          style={{ transformOrigin: "0% 50%" }}
          className="h-[2px] w-14 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A855F7]"
        />
        <p className="max-w-[65ch] pt-1 text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
