"use client";

import { m, useReducedMotion } from "framer-motion";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Masked word-by-word reveal (pure transform inside overflow-hidden word masks).
 * Falls back to crisp instant static text when prefers-reduced-motion is enabled.
 */
export default function RevealText({
  text,
  className = "",
  delay = 0,
  stagger = 0.065,
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <m.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0.001 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.62,
              delay: delay + index * stagger,
              ease: EASE,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </m.span>
        </span>
      ))}
    </span>
  );
}
