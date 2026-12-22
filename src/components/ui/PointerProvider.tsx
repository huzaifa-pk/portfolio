"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useMotionValue, useReducedMotion, type MotionValue } from "framer-motion";

export type CursorVariant =
  | "default"
  | "pointer"
  | "view"
  | "open"
  | "close"
  | "text"
  | "disabled"
  | "native";

export interface CursorState {
  variant: CursorVariant;
  label: string;
}

export interface PointerSnapshot {
  x: number;
  y: number;
  inside: boolean;
  interactive: boolean;
}

type PointerListener = (snapshot: PointerSnapshot) => void;
type CursorListener = (state: CursorState) => void;

interface PointerContextValue {
  clientX: MotionValue<number>;
  clientY: MotionValue<number>;
  isInside: MotionValue<number>;
  isInteractive: MotionValue<number>;
  isPressed: MotionValue<number>;
  subscribe: (listener: PointerListener) => () => void;
  subscribeCursor: (listener: CursorListener) => () => void;
}

const PointerContext = createContext<PointerContextValue | null>(null);

export function usePointer(): PointerContextValue | null {
  return useContext(PointerContext);
}

const DEFAULT_CURSOR: CursorState = { variant: "default", label: "" };

const TEXT_INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="file"]):not([type="color"]), textarea, [contenteditable="true"]';

function resolveCursorState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return DEFAULT_CURSOR;

  if (target.closest("iframe, select, option")) {
    return { variant: "native", label: "" };
  }

  if (target.closest(':disabled, [aria-disabled="true"]')) {
    return { variant: "disabled", label: "" };
  }

  if (target.closest(TEXT_INPUT_SELECTOR)) {
    return { variant: "text", label: "" };
  }

  const interactiveOrTagged = target.closest(
    'a, button, [role="tab"], [data-cursor]',
  );

  if (interactiveOrTagged) {
    const attr = interactiveOrTagged.getAttribute("data-cursor");
    if (attr) {
      switch (attr) {
        case "view":
          return { variant: "view", label: "View" };
        case "open":
          return { variant: "open", label: "Open" };
        case "close":
          return { variant: "close", label: "Close" };
        case "text":
          return { variant: "text", label: "" };
        case "disabled":
          return { variant: "disabled", label: "" };
        case "native":
          return { variant: "native", label: "" };
        case "default":
          return DEFAULT_CURSOR;
        default:
          return { variant: "pointer", label: "" };
      }
    }
    return { variant: "pointer", label: "" };
  }

  if (target.closest('[role="button"]')) {
    return { variant: "pointer", label: "" };
  }

  return DEFAULT_CURSOR;
}

/**
 * Single app-wide rAF-throttled passive pointer listener.
 * Powers CursorGlow, CustomCursor, CutoutPortrait parallax/tilt, GlassCard spotlight/tilt,
 * and magnetic buttons with ZERO React re-renders on pointer move.
 */
export default function PointerProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const clientX = useMotionValue(-600);
  const clientY = useMotionValue(-600);
  const isInside = useMotionValue(0);
  const isInteractive = useMotionValue(0);
  const isPressed = useMotionValue(0);
  const listenersRef = useRef<Set<PointerListener>>(new Set());
  const cursorListenersRef = useRef<Set<CursorListener>>(new Set());
  const cursorStateRef = useRef<CursorState>(DEFAULT_CURSOR);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let rafId = 0;
    let scheduled = false;
    let latest: PointerSnapshot = {
      x: -600,
      y: -600,
      inside: false,
      interactive: false,
    };

    const setCursorState = (next: CursorState) => {
      const prev = cursorStateRef.current;
      if (prev.variant === next.variant && prev.label === next.label) return;
      cursorStateRef.current = next;
      cursorListenersRef.current.forEach((fn) => fn(next));
    };

    const emit = () => {
      scheduled = false;
      clientX.set(latest.x);
      clientY.set(latest.y);
      isInside.set(latest.inside ? 1 : 0);
      isInteractive.set(latest.interactive ? 1 : 0);
      listenersRef.current.forEach((fn) => fn(latest));
    };

    const scheduleEmit = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = window.requestAnimationFrame(emit);
      }
    };

    const handleMove = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const interactive = Boolean(
        target?.closest?.('a, button, [role="tab"], [role="button"], input, textarea, select'),
      );
      latest = {
        x: event.clientX,
        y: event.clientY,
        inside: true,
        interactive,
      };
      scheduleEmit();
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setCursorState(resolveCursorState(event.target));
    };

    const handleMouseDown = () => {
      isPressed.set(1);
    };

    const handleMouseUp = () => {
      isPressed.set(0);
    };

    const handleLeave = () => {
      latest = { ...latest, inside: false, interactive: false };
      isPressed.set(0);
      setCursorState(DEFAULT_CURSOR);
      scheduleEmit();
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, [clientX, clientY, isInside, isInteractive, isPressed, prefersReducedMotion]);

  const subscribe = useRef((listener: PointerListener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }).current;

  const subscribeCursor = useRef((listener: CursorListener) => {
    cursorListenersRef.current.add(listener);
    listener(cursorStateRef.current);
    return () => {
      cursorListenersRef.current.delete(listener);
    };
  }).current;

  return (
    <PointerContext.Provider
      value={{
        clientX,
        clientY,
        isInside,
        isInteractive,
        isPressed,
        subscribe,
        subscribeCursor,
      }}
    >
      {children}
    </PointerContext.Provider>
  );
}
