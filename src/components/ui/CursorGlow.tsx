"use client";

import { useEffect, useState } from "react";
import { m, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { usePointer } from "@/components/ui/PointerProvider";

const GLOW_SIZE = 480;
const HALF = GLOW_SIZE / 2;

export default function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const pointer = usePointer();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !pointer) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
  }, [pointer, prefersReducedMotion]);

  if (!enabled || !pointer) return null;

  return <CursorGlowInner pointer={pointer} />;
}

function CursorGlowInner({
  pointer,
}: {
  pointer: NonNullable<ReturnType<typeof usePointer>>;
}) {
  const rawX = useTransform(pointer.clientX, (v) => v - HALF);
  const rawY = useTransform(pointer.clientY, (v) => v - HALF);
  const x = useSpring(rawX, { stiffness: 150, damping: 24, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 150, damping: 24, mass: 0.45 });
  const baseOpacity = useSpring(pointer.isInside, {
    stiffness: 200,
    damping: 28,
  });
  const interactiveSpring = useSpring(pointer.isInteractive, {
    stiffness: 260,
    damping: 26,
  });

  const scale = useTransform(interactiveSpring, [0, 1], [1, 1.24]);
  const opacity = useTransform(
    [baseOpacity, interactiveSpring] as const,
    ([inside, active]: number[]) => inside * (0.78 + active * 0.22),
  );

  return (
    <div
      aria-hidden="true"
      data-cursor-glow=""
      className="pointer-events-none fixed inset-0 z-[var(--z-cursor-glow)] overflow-hidden"
    >
      <m.div
        style={{ x, y, scale, opacity }}
        className="h-[480px] w-[480px] rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(34, 211, 238, 0.19) 0%, rgba(168, 85, 247, 0.085) 42%, transparent 72%)",
          }}
        />
      </m.div>
    </div>
  );
}
