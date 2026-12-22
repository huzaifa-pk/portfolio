"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import GlowImage from "@/components/GlowImage";
import Badge from "@/components/ui/Badge";
import { useScrollLock } from "@/components/ui/useScrollLock";
import type { GalleryItem } from "@/data/galleryData";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  returnFocusTo?: HTMLElement | null;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  returnFocusTo,
}: LightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useScrollLock(isOpen);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current =
      returnFocusTo ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      const target = returnFocusTo ?? previouslyFocusedRef.current;
      if (target && target.isConnected) {
        window.requestAnimationFrame(() => target.focus());
      }
    };
  }, [isOpen, onClose, onPrev, onNext, returnFocusTo]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <div
          key="gallery-lightbox-root"
          className="fixed inset-0 z-[var(--z-modal-backdrop)]"
        >
          <m.div
            aria-hidden="true"
            data-cursor="close"
            data-glass-essential="true"
            onClick={onClose}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: EASE,
            }}
            className="fixed inset-0 bg-[#09090B]/68 backdrop-blur-[5px]"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            className="pointer-events-none fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 sm:p-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="glass-faux-chip pointer-events-auto absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous image"
              className="glass-faux-chip pointer-events-auto absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next image"
              className="glass-faux-chip pointer-events-auto absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <m.div
              data-cursor="default"
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.24,
                ease: EASE,
              }}
              className="pointer-events-auto flex max-h-[88dvh] w-full max-w-4xl flex-col items-center gap-4 px-10 sm:px-14"
            >
              <div className="flex w-full items-center justify-center">
                <GlowImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  priority
                  sizes="(max-width: 1024px) 92vw, 860px"
                  className="max-h-[72dvh] w-auto"
                  imageClassName="max-h-[72dvh] w-auto object-contain"
                />
              </div>

              <div
                data-glass-essential="true"
                className="glass-3 flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 rounded-[12px] px-5 py-3"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeItem.category ? (
                    <Badge accent="cyan">{activeItem.category}</Badge>
                  ) : null}
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {activeItem.caption}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            </m.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
