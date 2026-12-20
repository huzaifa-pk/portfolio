"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export default function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 24, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 24, mass: 0.9 });

  const shift1X = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const shift1Y = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const shift2X = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const shift2Y = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX / window.innerWidth - 0.5);
      mouseY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050505]"
    >
      {/* Subtle deep gradient base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0c0b18_0%,#050505_64%)]" />

      {/* Toned-down slowly morphing neon gradient blobs with subtle mouse parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: shift1X, y: shift1Y }}
        className="absolute inset-0"
      >
        <div
          className={`absolute -left-[14%] -top-[12%] h-[40vw] max-h-[540px] w-[40vw] max-w-[540px] min-h-[260px] min-w-[260px] rounded-full bg-[#00F0FF]/13 blur-[130px] ${
            prefersReducedMotion ? "" : "animate-blob-1"
          }`}
        />
        <div
          className={`absolute -bottom-[16%] left-[18%] h-[42vw] max-h-[560px] w-[42vw] max-w-[560px] min-h-[260px] min-w-[260px] rounded-full bg-[#8B5CF6]/11 blur-[140px] ${
            prefersReducedMotion ? "" : "animate-blob-3"
          }`}
        />
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { x: shift2X, y: shift2Y }}
        className="absolute inset-0"
      >
        <div
          className={`absolute -right-[12%] top-[8%] h-[44vw] max-h-[560px] w-[44vw] max-w-[560px] min-h-[280px] min-w-[280px] rounded-full bg-[#A855F7]/13 blur-[140px] ${
            prefersReducedMotion ? "" : "animate-blob-2"
          }`}
        />
        <div
          className={`absolute bottom-[12%] right-[12%] h-[32vw] max-h-[420px] w-[32vw] max-w-[420px] min-h-[220px] min-w-[220px] rounded-full bg-[#4F46E5]/13 blur-[125px] ${
            prefersReducedMotion ? "" : "animate-blob-4"
          }`}
        />
      </motion.div>

      {/* Glassmorphism frost layer for smooth blending */}
      <div className="absolute inset-0 bg-[#050505]/36 backdrop-blur-[16px]" />

      {/* Faint cyber grid with radial mask */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)",
        }}
      />

      {/* Subtle SVG grain texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
