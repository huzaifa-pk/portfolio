"use client";

import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { usePointer, type CursorState } from "@/components/ui/PointerProvider";
import { siteConfig } from "@/data/siteConfig";

const RING_SIZE = 34;
const DOT_SIZE = 7;

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const pointer = usePointer();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!siteConfig.customCursor || prefersReducedMotion || !pointer) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [pointer, prefersReducedMotion]);

  if (!enabled || !pointer) return null;

  return <CustomCursorInner pointer={pointer} />;
}

function CustomCursorInner({
  pointer,
}: {
  pointer: NonNullable<ReturnType<typeof usePointer>>;
}) {
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const dotInnerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const stateRef = useRef<CursorState>({ variant: "default", label: "" });
  const pressedRef = useRef(false);

  const dotX = useTransform(pointer.clientX, (v) => v - DOT_SIZE / 2);
  const dotY = useTransform(pointer.clientY, (v) => v - DOT_SIZE / 2);

  const rawRingX = useTransform(pointer.clientX, (v) => v - RING_SIZE / 2);
  const rawRingY = useTransform(pointer.clientY, (v) => v - RING_SIZE / 2);
  const ringX = useSpring(rawRingX, { stiffness: 280, damping: 26, mass: 0.35 });
  const ringY = useSpring(rawRingY, { stiffness: 280, damping: 26, mass: 0.35 });

  useEffect(() => {
    const applyVisuals = () => {
      const ringEl = ringInnerRef.current;
      const dotEl = dotInnerRef.current;
      const labelEl = labelRef.current;
      if (!ringEl || !dotEl || !labelEl) return;

      const { variant, label } = stateRef.current;
      const pressed = pressedRef.current;
      const inside = pointer.isInside.get() > 0.5;

      const pressFactor = pressed ? 0.82 : 1;

      if (!inside || variant === "text" || variant === "native") {
        ringEl.style.opacity = "0";
        dotEl.style.opacity = "0";
        labelEl.style.opacity = "0";
        labelEl.textContent = "";
        return;
      }

      if (variant === "view" || variant === "open" || variant === "close") {
        ringEl.style.opacity = "1";
        ringEl.style.transform = `scale(${(2.05 * pressFactor).toFixed(2)})`;
        ringEl.style.backgroundColor = "rgba(24, 24, 27, 0.9)";
        ringEl.style.borderColor =
          variant === "close"
            ? "rgba(168, 85, 247, 0.65)"
            : "rgba(34, 211, 238, 0.65)";

        dotEl.style.opacity = "0";
        dotEl.style.transform = "scale(0)";

        labelEl.textContent = label;
        labelEl.style.opacity = "1";
        labelEl.style.transform = `scale(${(1 / (2.05 * pressFactor)).toFixed(3)})`;
        return;
      }

      labelEl.textContent = "";
      labelEl.style.opacity = "0";

      if (variant === "pointer") {
        ringEl.style.opacity = "1";
        ringEl.style.transform = `scale(${(1.6 * pressFactor).toFixed(2)})`;
        ringEl.style.backgroundColor = "rgba(34, 211, 238, 0.1)";
        ringEl.style.borderColor = "rgba(34, 211, 238, 0.72)";

        dotEl.style.opacity = "0.8";
        dotEl.style.transform = "scale(0.45)";
        return;
      }

      if (variant === "disabled") {
        ringEl.style.opacity = "0.32";
        ringEl.style.transform = "scale(0.9)";
        ringEl.style.backgroundColor = "transparent";
        ringEl.style.borderColor = "rgba(161, 161, 170, 0.45)";

        dotEl.style.opacity = "0.3";
        dotEl.style.transform = "scale(0.7)";
        return;
      }

      // Default idle state
      ringEl.style.opacity = "0.95";
      ringEl.style.transform = `scale(${pressFactor.toFixed(2)})`;
      ringEl.style.backgroundColor = "transparent";
      ringEl.style.borderColor = "rgba(34, 211, 238, 0.55)";

      dotEl.style.opacity = "1";
      dotEl.style.transform = `scale(${(pressed ? 0.75 : 1).toFixed(2)})`;
    };

    const unsubCursor = pointer.subscribeCursor((next) => {
      stateRef.current = next;
      applyVisuals();
    });

    const unsubPressed = pointer.isPressed.on("change", (v) => {
      pressedRef.current = v > 0.5;
      applyVisuals();
    });

    const unsubInside = pointer.isInside.on("change", () => {
      applyVisuals();
    });

    applyVisuals();

    return () => {
      unsubCursor();
      unsubPressed();
      unsubInside();
    };
  }, [pointer]);

  return (
    <div
      aria-hidden="true"
      data-custom-cursor=""
      className="pointer-events-none fixed inset-0 z-[var(--z-cursor)] overflow-hidden"
    >
      {/* Lagging thin outer ring */}
      <m.div
        style={{ x: ringX, y: ringY }}
        className="fixed left-0 top-0 h-[34px] w-[34px] will-change-transform"
      >
        <div
          ref={ringInnerRef}
          className="custom-cursor-ring-inner relative flex h-full w-full items-center justify-center rounded-full border border-[#22D3EE]/55"
          style={{
            opacity: 0,
            backgroundColor: "transparent",
            boxShadow: "inset 0 0 0 1px rgba(168, 85, 247, 0.14)",
          }}
        >
          <span
            ref={labelRef}
            className="custom-cursor-label pointer-events-none select-none font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F4F4F5]"
            style={{ opacity: 0 }}
          />
        </div>
      </m.div>

      {/* Exact solid cyan center dot */}
      <m.div
        style={{ x: dotX, y: dotY }}
        className="fixed left-0 top-0 h-[7px] w-[7px] will-change-transform"
      >
        <div
          ref={dotInnerRef}
          className="custom-cursor-dot-inner h-full w-full rounded-full bg-[#22D3EE]"
          style={{ opacity: 0 }}
        />
      </m.div>
    </div>
  );
}
