"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

interface CutoutPortraitProps {
  /** Path to transparent head-to-mid-chest PNG cutout (set in src/data/siteConfig.ts) */
  src: string;
  alt: string;
}

/**
 * Refined Hero 3D Cutout Portrait Showcase:
 * - Toned-down dark glass frame (white/3-5%) with faint cyan-to-violet tint (~12%)
 * - Thin 1px gradient border with gentle outer glow (+~30% on hover)
 * - Soft single-hue rim light (cyan with a hint of violet) tracing the silhouette
 * - Tighter head-to-mid-chest crop fading smoothly into the bottom of the frame
 * - Gentle head pop-out with top clearance so it never overlaps the navbar
 * - Subtle mouse-tracking 3D tilt + gentle y-axis levitation
 */
export default function CutoutPortrait({ src, alt }: CutoutPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsTouchDevice(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 22, mass: 0.65 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const bgShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const bgShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const figureShiftX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const figureShiftY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isTouchDevice || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(Math.max(-0.5, Math.min(0.5, normX)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, normY)));
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const shouldIdleFloat = !prefersReducedMotion;

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        shouldIdleFloat
          ? { y: [0, -6, 0] }
          : undefined
      }
      transition={
        shouldIdleFloat
          ? { duration: 6.2, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
      className="group/portrait relative mx-auto flex w-full max-w-[340px] items-end justify-center pt-10 sm:pt-12"
      style={{ perspective: "1200px" }}
    >
      {/* Subtle ambient cool halo (toned down, zero heavy magenta) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-2 top-12 -z-10 rounded-[36px] bg-gradient-to-tr from-[#00F0FF]/12 via-[#6366F1]/10 to-[#8B5CF6]/10 opacity-70 blur-2xl transition-opacity duration-500 group-hover/portrait:opacity-95"
      />

      {/* 3D Tilting Stage */}
      <motion.div
        style={
          prefersReducedMotion || isTouchDevice
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative h-[270px] w-[235px] sm:h-[315px] sm:w-[278px] md:h-[340px] md:w-[300px] lg:h-[365px] lg:w-[324px]"
      >
        {/* BACK LAYER: Thin 1px gradient border + dark glass frame */}
        <div
          className="neon-gradient-border absolute inset-0 rounded-3xl p-[1px] shadow-[0_0_22px_rgba(0,240,255,0.12),0_0_38px_rgba(139,92,246,0.09)] transition-shadow duration-500 group-hover/portrait:shadow-[0_0_28px_rgba(0,240,255,0.16),0_0_48px_rgba(139,92,246,0.12)]"
          style={{ transform: "translateZ(0px)" }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[23px] bg-[#0B0C14]/82 backdrop-blur-xl">
            {/* Subtle white/4 glass sheen */}
            <div className="absolute inset-0 bg-white/[0.035]" />

            {/* Very faint cool cyan-to-violet tint (10-14% opacity) */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: bgShiftX, y: bgShiftY }
              }
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(0,240,255,0.13),transparent_56%),radial-gradient(circle_at_24%_78%,rgba(139,92,246,0.11),transparent_58%)]"
            />

            {/* Minimal thin geometric ring backdrop */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: bgShiftX, y: bgShiftY }
              }
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="absolute h-[200px] w-[200px] rounded-full border border-[#00F0FF]/12 sm:h-[238px] sm:w-[238px]" />
              <div className="absolute h-[145px] w-[145px] rounded-full border border-[#8B5CF6]/10 sm:h-[175px] sm:w-[175px]" />
            </motion.div>

            {/* Subtle diagonal glare sweep on hover */}
            <div
              aria-hidden="true"
              className="portrait-glare pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0"
            />
          </div>
        </div>

        {/* MIDDLE LAYER: Mid-chest transparent cutout with gentle head pop-out */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            transform: "translateZ(36px)",
            clipPath: "inset(-90px -80px 0px -80px round 0 0 23px 23px)",
          }}
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: figureShiftX, y: figureShiftY }
            }
            className="flex h-full w-full items-end justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="portrait-silhouette-glow h-[112%] w-auto max-w-[104%] select-none object-contain object-bottom"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 76%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 76%, transparent 100%)",
              }}
              draggable={false}
            />
          </motion.div>
        </div>

        {/* FRONT LAYER: Soft bottom fade & thin specular edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
          style={{ transform: "translateZ(48px)" }}
        >
          <div className="absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#08090F] via-[#08090F]/70 to-transparent" />
          <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/45 to-transparent" />
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}
