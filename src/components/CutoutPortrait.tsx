"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { usePointer } from "@/components/ui/PointerProvider";
import { useInViewPause } from "@/components/ui/useInViewPause";

interface CutoutPortraitProps {
  src: string;
  alt: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Hero Portrait Showcase (hair-safe pop-out + multi-depth parallax):
 * - Portrait wrapper uses `overflow-visible` and clips ONLY the bottom edge via
 *   `clipPath: inset(-160px -120px 0px -120px)` so the FULL hair + rim light rise
 *   cleanly above the top edge of the frame at every breakpoint.
 * - Pre-baked rim-light `profile-cutout.webp` (616x770, 10% top headroom, zero runtime drop-shadow).
 * - Multi-depth mouse parallax powered by the shared PointerProvider (zero extra listeners).
 */
export default function CutoutPortrait({ src, alt }: CutoutPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const pointer = usePointer();
  const paused = useInViewPause(containerRef);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothX = useSpring(normX, { stiffness: 165, damping: 24, mass: 0.6 });
  const smoothY = useSpring(normY, { stiffness: 165, damping: 24, mass: 0.6 });

  // Multi-depth parallax layers: frame tilts, background rings shift opposite, portrait leads
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const ringsX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const ringsY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const figureX = useTransform(smoothX, [-0.5, 0.5], [7, -7]);
  const figureY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  useEffect(() => {
    if (prefersReducedMotion || paused || !pointer || !containerRef.current) {
      normX.set(0);
      normY.set(0);
      return;
    }
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const el = containerRef.current;
    return pointer.subscribe(({ x, y, inside }) => {
      if (!inside) {
        normX.set(0);
        normY.set(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const pad = 120;
      if (
        x >= rect.left - pad &&
        x <= rect.right + pad &&
        y >= rect.top - pad &&
        y <= rect.bottom + pad
      ) {
        normX.set(Math.max(-0.5, Math.min(0.5, (x - rect.left) / rect.width - 0.5)));
        normY.set(Math.max(-0.5, Math.min(0.5, (y - rect.top) / rect.height - 0.5)));
      } else {
        normX.set(0);
        normY.set(0);
      }
    });
  }, [normX, normY, paused, pointer, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      data-portrait-frame=""
      data-paused={paused ? "true" : "false"}
      className="mx-auto flex w-full max-w-[340px] items-end justify-center overflow-visible pt-16 sm:pt-20 lg:pt-20"
      style={{ perspective: "1100px" }}
    >
      {/* Scale-and-rise entrance (LCP-safe: opacity starts subtle, never hidden!) */}
      <m.div
        initial={prefersReducedMotion ? false : { scale: 0.96, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`overflow-visible ${prefersReducedMotion ? "" : "animate-float-portrait"}`}
      >
        <m.div
          style={
            prefersReducedMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          className="relative h-[264px] w-[238px] overflow-visible sm:h-[304px] sm:w-[272px] lg:h-[336px] lg:w-[300px]"
        >
          {/* BACK LAYER: glass-3 frame + thin 1px cyan-to-purple gradient border (~40%) + faint rings/particles */}
          <div
            className="absolute inset-0 rounded-[12px] p-px"
            style={{
              background:
                "linear-gradient(135deg, rgba(34,211,238,0.42) 0%, rgba(255,255,255,0.10) 50%, rgba(168,85,247,0.38) 100%)",
            }}
          >
            <div className="glass-3 relative h-full w-full overflow-hidden rounded-[11px] border-0">
              {/* Soft inner gradient wash behind the figure */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 35%, rgba(34,211,238,0.14) 0%, rgba(168,85,247,0.10) 52%, transparent 80%)",
                }}
              />
              <m.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: ringsX, y: ringsY }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div
                  className={`absolute h-[206px] w-[206px] rounded-full border border-dashed border-[#22D3EE]/14 sm:h-[238px] sm:w-[238px] ${
                    prefersReducedMotion ? "" : "animate-ring-spin"
                  }`}
                />
                <div
                  className={`absolute h-[152px] w-[152px] rounded-full border border-[#A855F7]/12 sm:h-[180px] sm:w-[180px] ${
                    prefersReducedMotion ? "" : "animate-ring-spin-reverse"
                  }`}
                />
              </m.div>

              {!prefersReducedMotion && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <span className="animate-particle-float absolute left-[13%] top-[20%] h-1.5 w-1.5 rounded-full bg-[#22D3EE]/55" />
                  <span
                    className="animate-particle-float absolute right-[14%] top-[30%] h-1.5 w-1.5 rounded-full bg-[#A855F7]/50"
                    style={{ animationDelay: "1.4s" }}
                  />
                  <span
                    className="animate-particle-float absolute bottom-[26%] left-[20%] h-1 w-1 rounded-full bg-[#22D3EE]/45"
                    style={{ animationDelay: "2.6s" }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* MIDDLE LAYER: overflow-visible pop-out! Clips ONLY bottom edge so FULL hair rises above frame */}
          <div
            data-portrait-figure=""
            className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-visible"
            style={{
              clipPath: "inset(-160px -120px 0px -120px round 0 0 12px 12px)",
            }}
          >
            <m.div
              style={prefersReducedMotion ? undefined : { x: figureX, y: figureY }}
              className="flex h-full w-full items-end justify-center overflow-visible"
            >
              <Image
                src={src}
                alt={alt}
                width={616}
                height={770}
                priority
                sizes="(max-width: 640px) 238px, (max-width: 1024px) 272px, 300px"
                className="h-[126%] w-auto max-w-none select-none object-contain object-bottom"
                style={{ objectPosition: "50% 100%" }}
                draggable={false}
              />
            </m.div>
          </div>

          {/* FRONT LAYER: Soft mid-chest bottom fade inside the glass frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-px bottom-px h-[22%] rounded-b-[11px] bg-gradient-to-t from-[#0d0d12]/90 via-[#0d0d12]/50 to-transparent"
          />
        </m.div>
      </m.div>
    </div>
  );
}
