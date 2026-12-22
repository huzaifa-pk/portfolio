"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { usePointer } from "@/components/ui/PointerProvider";

export type GlassVariant = "faux" | "glass-1" | "glass-2" | "glass-3";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  tilt?: boolean;
  variant?: GlassVariant;
  essential?: boolean;
}

const variantClasses: Record<GlassVariant, string> = {
  faux: "glass-faux",
  "glass-1": "glass-1",
  "glass-2": "glass-2",
  "glass-3": "glass-3",
};

export default function GlassCard({
  children,
  className = "",
  interactive = true,
  tilt = true,
  variant = "faux",
  essential = false,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = usePointer();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!interactive || prefersReducedMotion || !pointer || !ref.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const el = ref.current;
    let isHovered = false;

    const unsubscribe = pointer.subscribe(({ x, y, inside }) => {
      if (!inside) {
        if (isHovered) {
          isHovered = false;
          el.dataset.spot = "false";
          el.style.transform = "";
        }
        return;
      }

      const rect = el.getBoundingClientRect();
      const within =
        x >= rect.left - 24 &&
        x <= rect.right + 24 &&
        y >= rect.top - 24 &&
        y <= rect.bottom + 24;

      if (!within) {
        if (isHovered) {
          isHovered = false;
          el.dataset.spot = "false";
          el.style.transform = "";
        }
        return;
      }

      isHovered = true;
      const lx = x - rect.left;
      const ly = y - rect.top;
      el.dataset.spot = "true";
      el.style.setProperty("--mx", `${Math.round(lx)}px`);
      el.style.setProperty("--my", `${Math.round(ly)}px`);

      if (tilt && rect.width > 0 && rect.height > 0) {
        const nx = Math.max(-0.5, Math.min(0.5, lx / rect.width - 0.5));
        const ny = Math.max(-0.5, Math.min(0.5, ly / rect.height - 0.5));
        const rx = (-ny * 5.5).toFixed(2);
        const ry = (nx * 5.5).toFixed(2);
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0,-2px,0)`;
      }
    });

    return () => {
      unsubscribe();
      el.dataset.spot = "false";
      el.style.transform = "";
    };
  }, [interactive, pointer, prefersReducedMotion, tilt]);

  return (
    <div
      ref={ref}
      data-spot="false"
      data-glass-essential={essential ? "true" : undefined}
      className={`spotlight-card ${variantClasses[variant]} ${
        interactive ? "glass-hover-ring hover:border-[var(--border-hover)]" : ""
      } relative overflow-hidden rounded-[12px] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      {children}
    </div>
  );
}
