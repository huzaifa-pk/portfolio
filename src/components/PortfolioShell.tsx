"use client";

import { useEffect, useState } from "react";
import { Clock, GitCommitHorizontal } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import TabTransition from "@/components/TabTransition";
import CursorGlow from "@/components/ui/CursorGlow";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Gallery from "@/components/sections/Gallery";
import Home from "@/components/sections/Home";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Volunteer from "@/components/sections/Volunteer";
import { siteConfig, type TabId } from "@/data/siteConfig";

interface LastUpdatedInfo {
  updatedAt: string;
  source: "github" | "git" | "build";
  commitSha: string | null;
  commitUrl: string | null;
  repo: string | null;
}

function formatLastUpdated(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(parsed);
}

export default function PortfolioShell() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [mounted, setMounted] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<LastUpdatedInfo>({
    updatedAt: process.env.NEXT_PUBLIC_GIT_COMMIT_DATE ?? "",
    source: "build",
    commitSha: null,
    commitUrl: null,
    repo: process.env.NEXT_PUBLIC_GITHUB_REPO || null,
  });

  useEffect(() => {
    setMounted(true);
    let cancelled = false;

    fetch("/api/last-updated")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: (LastUpdatedInfo & { ok?: boolean }) | null) => {
        if (!cancelled && data?.ok && data.updatedAt) {
          setLastUpdated({
            updatedAt: data.updatedAt,
            source: data.source,
            commitSha: data.commitSha ?? null,
            commitUrl: data.commitUrl ?? null,
            repo: data.repo ?? null,
          });
        }
      })
      .catch(() => {
        // Keep embedded build timestamp on transient network failure
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <AnimatedBackground />
      <CursorGlow />
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

      <main className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8">
        <TabTransition activeTab={activeTab}>
          {activeTab === "home" && <Home onNavigateTab={handleTabChange} />}
          {activeTab === "experience" && <Experience />}
          {activeTab === "volunteer" && <Volunteer />}
          {activeTab === "projects" && <Projects />}
          {activeTab === "skills" && <Skills />}
          {activeTab === "gallery" && <Gallery />}
          {activeTab === "contact" && <Contact />}
        </TabTransition>
      </main>

      <footer className="relative border-t border-white/10 bg-[#05050A]/50 px-4 py-6 text-center backdrop-blur-md">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location} ·{" "}
          <span className="text-neon-gradient font-medium">
            {siteConfig.tagline}
          </span>
        </p>

        {mounted && lastUpdated.updatedAt && (
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              {lastUpdated.source === "github" ? (
                <GitCommitHorizontal className="h-3.5 w-3.5 text-[#00F0FF]/70" />
              ) : (
                <Clock className="h-3.5 w-3.5 text-[#00F0FF]/70" />
              )}
              <span>
                Last updated: {formatLastUpdated(lastUpdated.updatedAt)}
              </span>
            </span>

            {lastUpdated.commitSha && lastUpdated.commitUrl && (
              <a
                href={lastUpdated.commitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-cyan-300/90 transition-colors hover:border-[#00F0FF]/45 hover:text-cyan-200"
              >
                #{lastUpdated.commitSha}
              </a>
            )}
          </div>
        )}
      </footer>
    </div>
  );
}
