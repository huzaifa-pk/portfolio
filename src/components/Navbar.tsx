"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  FolderKanban,
  HeartHandshake,
  Home,
  Images,
  Mail,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { siteConfig, type TabId } from "@/data/siteConfig";

interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  onTabPrefetch?: (tab: TabId) => void;
}

const tabIcons: Record<TabId, LucideIcon> = {
  home: Home,
  experience: Briefcase,
  volunteer: HeartHandshake,
  projects: FolderKanban,
  skills: Sparkles,
  gallery: Images,
  contact: Mail,
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar({
  activeTab,
  onTabChange,
  onTabPrefetch,
}: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const tabs = siteConfig.tabs;
    const currentIndex = tabs.findIndex((t) => t.id === activeTab);
    if (currentIndex === -1) return;

    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== -1) {
      event.preventDefault();
      onTabChange(tabs[nextIndex].id);
    }
  };

  return (
    <m.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`fixed left-1/2 z-[var(--z-navbar)] w-fit max-w-[calc(100vw-1rem)] -translate-x-1/2 transition-[top,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "top-2 scale-[0.97]" : "top-3 scale-100 sm:top-4"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        data-glass-essential="true"
        className={`glass-2 rounded-full p-1 transition-[border-color] duration-200 ${
          scrolled ? "border-white/[0.14]" : ""
        }`}
      >
        <div
          role="tablist"
          aria-label="Portfolio sections"
          onKeyDown={handleKeyDown}
          className="flex items-center gap-0.5 sm:gap-1"
        >
          {siteConfig.tabs.map((tab) => {
            const Icon = tabIcons[tab.id];
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                aria-label={tab.label}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onTabChange(tab.id)}
                onMouseEnter={() => onTabPrefetch?.(tab.id)}
                onFocus={() => onTabPrefetch?.(tab.id)}
                className={`relative flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:min-h-[38px] sm:px-3.5 sm:text-[13px] ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="activeTabPill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: EASE }
                    }
                    className="absolute inset-0 -z-10 rounded-full border border-[rgba(34,211,238,0.40)] bg-[rgba(34,211,238,0.12)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                  />
                )}

                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-muted)]"
                  }`}
                  strokeWidth={1.75}
                />
                <span className={isActive ? "inline" : "hidden md:inline"}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </m.header>
  );
}
