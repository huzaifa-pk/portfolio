"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
  tilt?: boolean;
  rounded?: "2xl" | "3xl";
}

export default function GlassCard({
  children,
  className = "",
  hoverGlow = true,
  tilt = false,
  rounded = "2xl",
}: GlassCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.5 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const radiusClass = rounded === "3xl" ? "rounded-3xl" : "rounded-2xl";
  const glowClass = hoverGlow
    ? "transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00F0FF]/30 hover:bg-white/[0.06] hover:shadow-[0_0_18px_rgba(0,240,255,0.10),0_0_32px_rgba(139,92,246,0.09)]"
    : "";

  const enableTilt = tilt && !prefersReducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !ref.current) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const baseClass = `relative overflow-hidden border border-white/10 bg-white/[0.045] backdrop-blur-xl ${radiusClass} ${glowClass} ${className}`;

  if (!enableTilt) {
    return (
      <div className={baseClass}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={baseClass}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      {children}
    </motion.div>
  );
}
