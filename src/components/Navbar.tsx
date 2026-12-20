"use client";

import type { KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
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

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();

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
    <motion.header
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 top-3 z-50 w-fit max-w-[calc(100vw-0.75rem)] -translate-x-1/2 sm:top-5"
    >
      <nav
        aria-label="Primary navigation"
        className="rounded-full border border-white/14 bg-[#0A0A0F]/75 p-1 shadow-[0_0_16px_rgba(0,240,255,0.10),0_0_30px_rgba(139,92,246,0.09)] backdrop-blur-xl sm:p-1.5"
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
                className={`relative flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] sm:px-3 sm:py-2 md:px-3.5 md:text-[13px] ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <>
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#00F0FF]/35 bg-gradient-to-r from-[#00F0FF]/14 via-[#8B5CF6]/14 to-[#A855F7]/12 shadow-[0_0_14px_rgba(0,240,255,0.18)]"
                    />
                    <motion.span
                      layoutId="activeTabUnderline"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                      className="pointer-events-none absolute inset-x-2.5 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#C084FC] opacity-90 shadow-[0_0_8px_rgba(0,240,255,0.6)] sm:inset-x-3"
                    />
                  </>
                )}

                <Icon
                  className={`h-4 w-4 shrink-0 md:h-[15px] md:w-[15px] ${
                    isActive ? "text-[#00F0FF]" : "text-slate-400"
                  }`}
                />
                {/* Compact mobile: show label on active tab only to guarantee zero overflow across 7 tabs */}
                <span className={isActive ? "inline" : "hidden sm:inline"}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}
