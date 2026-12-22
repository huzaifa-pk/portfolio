"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, Globe, X } from "lucide-react";
import GlowImage from "@/components/GlowImage";
import Badge from "@/components/ui/Badge";
import NeonButton from "@/components/ui/NeonButton";
import { useScrollLock } from "@/components/ui/useScrollLock";
import type { ProjectCategory } from "@/data/projectsData";

export interface UnifiedProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  badgeLabel: string;
  category: ProjectCategory | "Vercel";
  isVercel: boolean;
  liveUrl: string;
  githubUrl: string | null;
  image: string;
  imageAlt: string;
  updatedLabel?: string;
}

interface ProjectDetailModalProps {
  project: UnifiedProject | null;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function ProjectDetailModal({
  project,
  onClose,
  returnFocusTo,
}: ProjectDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const isOpen = Boolean(project);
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
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);

      const targetToFocus = returnFocusTo ?? previouslyFocusedRef.current;
      if (targetToFocus && targetToFocus.isConnected) {
        window.requestAnimationFrame(() => {
          targetToFocus.focus();
        });
      }
    };
  }, [isOpen, onClose, returnFocusTo]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          key="project-modal-root"
          className="fixed inset-0 z-[var(--z-modal-backdrop)]"
        >
          {/* Dimmed backdrop with light blur while modal is open */}
          <m.div
            aria-hidden="true"
            data-cursor="close"
            data-glass-essential="true"
            onClick={onClose}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: EASE,
            }}
            className="fixed inset-0 bg-[#09090B]/60 backdrop-blur-[5px]"
          />

          {/* Viewport-centered dialog (bottom sheet on mobile) */}
          <div className="pointer-events-none fixed inset-0 z-[var(--z-modal)] flex items-end justify-center p-0 sm:items-center sm:p-6">
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              data-cursor="default"
              data-glass-essential="true"
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 24 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 18 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.26,
                ease: EASE,
              }}
              className="glass-3 pointer-events-auto relative flex max-h-[92dvh] w-full max-w-[960px] flex-col overflow-hidden rounded-t-[16px] sm:max-h-[min(88dvh,900px)] sm:rounded-[16px]"
            >
              {/* Sticky header */}
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.10] bg-[#09090B]/25 px-5 py-4 sm:px-6 sm:py-5">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      accent={
                        project.isVercel || project.category === "Tech"
                          ? "cyan"
                          : "neutral"
                      }
                    >
                      {project.isVercel && (
                        <Globe className="h-3 w-3" strokeWidth={1.75} />
                      )}
                      {project.badgeLabel}
                    </Badge>
                    {project.updatedLabel && (
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Updated {project.updatedLabel}
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
                  >
                    {project.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="glass-faux-chip inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              {/* Internal scrolling body */}
              <div
                data-lenis-prevent=""
                className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6"
              >
                <div className="flex flex-col gap-5">
                  <div className="relative mx-auto aspect-[16/9] max-h-[380px] w-full overflow-hidden rounded-[12px]">
                    <GlowImage
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 860px"
                      className="h-full w-full"
                    />
                  </div>

                  <p className="max-w-[70ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} accent="neutral">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky footer with always-reachable primary actions */}
              <div className="flex shrink-0 flex-wrap items-center gap-3 border-t border-white/[0.10] bg-[#09090B]/25 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-4">
                {project.liveUrl && project.liveUrl !== "#" ? (
                  <NeonButton
                    variant="primary"
                    size="md"
                    href={project.liveUrl}
                    external
                    ariaLabel={`Visit live site for ${project.title}`}
                  >
                    <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                    <span>Visit Live Site</span>
                  </NeonButton>
                ) : (
                  <NeonButton
                    variant="primary"
                    size="md"
                    disabled
                    ariaLabel="Live site link not configured yet"
                  >
                    <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                    <span>Live Link Pending</span>
                  </NeonButton>
                )}

                {project.githubUrl && (
                  <NeonButton
                    variant="secondary"
                    size="md"
                    href={project.githubUrl}
                    external
                    ariaLabel={`View ${project.title} on GitHub`}
                  >
                    <Github className="h-4 w-4" strokeWidth={1.75} />
                    <span>View on GitHub</span>
                  </NeonButton>
                )}
              </div>
            </m.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
