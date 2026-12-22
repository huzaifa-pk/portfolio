"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { LazyMotion } from "framer-motion";
import { Github } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Home from "@/components/sections/Home";
import CursorGlow from "@/components/ui/CursorGlow";
import CustomCursor from "@/components/ui/CustomCursor";
import IntroOverlay from "@/components/ui/IntroOverlay";
import PointerProvider from "@/components/ui/PointerProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { projectsData } from "@/data/projectsData";
import { siteConfig, type TabId } from "@/data/siteConfig";
import type { VercelProjectItem } from "@/data/vercelFallback";

// Load domMax asynchronously so shared layoutId transitions work without bloating initial JS
const loadMotionFeatures = () =>
  import("framer-motion").then((res) => res.domMax);

const loadExperience = () => import("@/components/sections/Experience");
const loadVolunteer = () => import("@/components/sections/Volunteer");
const loadProjects = () => import("@/components/sections/Projects");
const loadSkills = () => import("@/components/sections/Skills");
const loadGallery = () => import("@/components/sections/Gallery");
const loadContact = () => import("@/components/sections/Contact");

const Experience = dynamic(loadExperience);
const Volunteer = dynamic(loadVolunteer);
const Projects = dynamic(loadProjects);
const Skills = dynamic(loadSkills);
const Gallery = dynamic(loadGallery);
const Contact = dynamic(loadContact);

const prefetchers: Partial<Record<TabId, () => Promise<unknown>>> = {
  experience: loadExperience,
  volunteer: loadVolunteer,
  projects: loadProjects,
  skills: loadSkills,
  gallery: loadGallery,
  contact: loadContact,
};

const VALID_TABS = new Set<TabId>(siteConfig.tabs.map((t) => t.id));

const COMMIT_SHORT_SHA = process.env.NEXT_PUBLIC_COMMIT_SHA ?? "";
const COMMIT_FULL_SHA = process.env.NEXT_PUBLIC_COMMIT_FULL_SHA ?? "";
const LAST_UPDATED = process.env.NEXT_PUBLIC_LAST_UPDATED ?? "";

interface PortfolioShellProps {
  vercelProjects: VercelProjectItem[];
}

export default function PortfolioShell({ vercelProjects }: PortfolioShellProps) {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [sweepKey, setSweepKey] = useState(0);
  const [visitedTabs, setVisitedTabs] = useState<Record<TabId, boolean>>({
    home: true,
    experience: false,
    volunteer: false,
    projects: false,
    skills: false,
    gallery: false,
    contact: false,
  });

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("tab");
    if (param && VALID_TABS.has(param as TabId)) {
      const target = param as TabId;
      setActiveTab(target);
      setVisitedTabs((prev) => ({ ...prev, [target]: true }));
    }

    const syncTabFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) return;
      let decoded = rawHash;
      try {
        decoded = decodeURIComponent(rawHash);
      } catch {
        // Keep raw hash if malformed
      }
      const matchesProject =
        projectsData.some((p) => p.id === decoded) ||
        vercelProjects.some((vp) => `vercel-${vp.id}` === decoded);
      if (matchesProject) {
        setActiveTab("projects");
        setVisitedTabs((prev) =>
          prev.projects ? prev : { ...prev, projects: true },
        );
      }
    };

    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, [vercelProjects]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const updateGlassTier = () => {
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4;
      document.documentElement.classList.toggle(
        "glass-reduced-blur",
        mq.matches || lowCores,
      );
    };
    updateGlassTier();
    mq.addEventListener("change", updateGlassTier);
    return () => {
      mq.removeEventListener("change", updateGlassTier);
      document.documentElement.classList.remove("glass-reduced-blur");
    };
  }, []);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const runPrefetch = () => {
      Object.values(prefetchers).forEach((fn) => {
        void fn?.();
      });
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(runPrefetch, { timeout: 2000 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(runPrefetch, 800);
    return () => window.clearTimeout(timer);
  }, []);

  const handleTabPrefetch = useCallback((tab: TabId) => {
    void prefetchers[tab]?.();
  }, []);

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
    setSweepKey((k) => k + 1);
    setVisitedTabs((prev) => (prev[tab] ? prev : { ...prev, [tab]: true }));
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const commitHref =
    COMMIT_FULL_SHA && siteConfig.repoUrl
      ? `${siteConfig.repoUrl}/commit/${COMMIT_FULL_SHA}`
      : siteConfig.repoUrl;

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <PointerProvider>
        <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[var(--bg)]">
          <IntroOverlay />
          <ScrollProgress />

          {/* Thin cyan sweep line on tab switch */}
          {sweepKey > 0 && (
            <div
              key={sweepKey}
              aria-hidden="true"
              className="tab-sweep-bar pointer-events-none fixed inset-x-0 top-0 z-[var(--z-progress)] h-[2px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent"
            />
          )}

          <AnimatedBackground />
          <CursorGlow />
          <CustomCursor />
          <Navbar
            activeTab={activeTab}
            onTabChange={handleTabChange}
            onTabPrefetch={handleTabPrefetch}
          />

          <main className="relative z-[var(--z-content)] mx-auto flex w-full max-w-[1160px] flex-1 flex-col px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8">
            <div
              id="panel-home"
              role="tabpanel"
              aria-labelledby="tab-home"
              hidden={activeTab !== "home"}
              className={activeTab === "home" ? "tab-panel-enter w-full" : "hidden"}
            >
              <Home
                active={activeTab === "home"}
                onNavigateTab={handleTabChange}
              />
            </div>

            {visitedTabs.experience && (
              <div
                id="panel-experience"
                role="tabpanel"
                aria-labelledby="tab-experience"
                hidden={activeTab !== "experience"}
                className={
                  activeTab === "experience" ? "tab-panel-enter w-full" : "hidden"
                }
              >
                <Experience />
              </div>
            )}

            {visitedTabs.volunteer && (
              <div
                id="panel-volunteer"
                role="tabpanel"
                aria-labelledby="tab-volunteer"
                hidden={activeTab !== "volunteer"}
                className={
                  activeTab === "volunteer" ? "tab-panel-enter w-full" : "hidden"
                }
              >
                <Volunteer />
              </div>
            )}

            {visitedTabs.projects && (
              <div
                id="panel-projects"
                role="tabpanel"
                aria-labelledby="tab-projects"
                hidden={activeTab !== "projects"}
                className={
                  activeTab === "projects" ? "tab-panel-enter w-full" : "hidden"
                }
              >
                <Projects
                  vercelProjects={vercelProjects}
                  active={activeTab === "projects"}
                />
              </div>
            )}

            {visitedTabs.skills && (
              <div
                id="panel-skills"
                role="tabpanel"
                aria-labelledby="tab-skills"
                hidden={activeTab !== "skills"}
                className={
                  activeTab === "skills" ? "tab-panel-enter w-full" : "hidden"
                }
              >
                <Skills />
              </div>
            )}

            {visitedTabs.gallery && (
              <div
                id="panel-gallery"
                role="tabpanel"
                aria-labelledby="tab-gallery"
                hidden={activeTab !== "gallery"}
                className={
                  activeTab === "gallery" ? "tab-panel-enter w-full" : "hidden"
                }
              >
                <Gallery active={activeTab === "gallery"} />
              </div>
            )}

            {visitedTabs.contact && (
              <div
                id="panel-contact"
                role="tabpanel"
                aria-labelledby="tab-contact"
                hidden={activeTab !== "contact"}
                className={
                  activeTab === "contact" ? "tab-panel-enter w-full" : "hidden"
                }
              >
                <Contact />
              </div>
            )}
          </main>

          <footer className="glass-1 relative z-[var(--z-content)] rounded-none border-x-0 border-b-0">
            <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
              <p className="text-xs text-[var(--text-secondary)]">
                © 2026 {siteConfig.name} · {siteConfig.location} ·{" "}
                <span className="text-[var(--text-primary)]">
                  {siteConfig.tagline}
                </span>
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--text-muted)]">
                {LAST_UPDATED && <span>Last updated: {LAST_UPDATED}</span>}
                <a
                  href={commitHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View this version on GitHub"
                  aria-label="View this version on GitHub"
                  className="glass-faux-chip inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {COMMIT_SHORT_SHA ? (
                    <span>#{COMMIT_SHORT_SHA}</span>
                  ) : (
                    <span>GitHub</span>
                  )}
                </a>
              </div>
            </div>
          </footer>
        </div>
      </PointerProvider>
    </LazyMotion>
  );
}
