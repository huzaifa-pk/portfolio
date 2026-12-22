"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, Globe } from "lucide-react";
import GlowImage from "@/components/GlowImage";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import ProjectDetailModal, {
  type UnifiedProject,
} from "@/components/ui/ProjectDetailModal";
import SectionHeader from "@/components/ui/SectionHeader";
import { projectsData, type ProjectCategory } from "@/data/projectsData";
import type { VercelProjectItem } from "@/data/vercelFallback";

type FilterOption = "All" | ProjectCategory | "Live on Vercel";

const FILTERS: FilterOption[] = [
  "All",
  "Tech",
  "Community",
  "Live on Vercel",
];

function formatUpdatedDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

/** Consistent skeleton placeholder for Vercel projects loading states */
export function ProjectCardSkeleton() {
  return (
    <div className="flex h-full flex-col gap-5 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="aspect-[16/10] w-full animate-pulse rounded-[12px] bg-white/[0.04]" />
      <div className="h-6 w-2/3 animate-pulse rounded bg-white/[0.05]" />
      <div className="space-y-2">
        <div className="h-4 w-full animate-pulse rounded bg-white/[0.04]" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-white/[0.04]" />
      </div>
    </div>
  );
}

interface ProjectsProps {
  vercelProjects: VercelProjectItem[];
  active?: boolean;
}

export default function Projects({
  vercelProjects,
  active = true,
}: ProjectsProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<UnifiedProject | null>(
    null,
  );
  const triggerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const unifiedProjects = useMemo<UnifiedProject[]>(() => {
    const curated: UnifiedProject[] = projectsData.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      tags: p.tags,
      badgeLabel: p.category,
      category: p.category,
      isVercel: false,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl === "#" ? null : p.githubUrl,
      image: p.image,
      imageAlt: p.imageAlt,
    }));

    const live: UnifiedProject[] = vercelProjects.map((vp) => ({
      id: `vercel-${vp.id}`,
      title: vp.title,
      description: vp.description,
      tags: vp.tags,
      badgeLabel: "Deployed on Vercel",
      category: "Vercel",
      isVercel: true,
      liveUrl: vp.liveUrl,
      githubUrl: vp.githubUrl,
      image: vp.image,
      imageAlt: `Preview artwork for ${vp.title}`,
      updatedLabel: formatUpdatedDate(vp.updatedAt),
    }));

    return [...curated, ...live];
  }, [vercelProjects]);

  const openProject = useCallback(
    (project: UnifiedProject, trigger?: HTMLElement | null) => {
      if (trigger) triggerRef.current = trigger;
      setSelectedProject(project);
      const targetHash = `#${encodeURIComponent(project.id)}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(
          { projectModal: project.id },
          "",
          `${window.location.pathname}${window.location.search}${targetHash}`,
        );
      }
    },
    [],
  );

  const closeProject = useCallback(() => {
    setSelectedProject((current) => {
      if (!current) return null;
      const expectedHash = `#${encodeURIComponent(current.id)}`;
      if (window.location.hash === expectedHash) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
      }
      return null;
    });
  }, []);

  // Close modal cleanly if user switches away from the Projects tab
  useEffect(() => {
    if (!active && selectedProject) {
      closeProject();
    }
  }, [active, selectedProject, closeProject]);

  // Sync URL hash <-> modal open state and support browser Back button
  useEffect(() => {
    const syncFromHash = () => {
      if (!active) return;
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) {
        setSelectedProject(null);
        return;
      }
      let decoded = rawHash;
      try {
        decoded = decodeURIComponent(rawHash);
      } catch {
        // Keep raw hash if malformed
      }
      const match = unifiedProjects.find((p) => p.id === decoded);
      if (match) {
        setSelectedProject(match);
      }
    };

    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [active, unifiedProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "All") return unifiedProjects;
    if (selectedFilter === "Live on Vercel") {
      return unifiedProjects.filter((p) => p.isVercel);
    }
    return unifiedProjects.filter((p) => p.category === selectedFilter);
  }, [selectedFilter, unifiedProjects]);

  return (
    <section aria-label="Projects and initiatives" className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Selected Work"
        title="Projects & Initiatives"
        description="Curated software engineering builds and community initiatives alongside live applications deployed on Vercel."
        action={
          <div
            role="group"
            aria-label="Filter projects by category"
            className="glass-faux-chip flex flex-wrap items-center gap-1 rounded-full p-1"
          >
            {FILTERS.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  aria-pressed={isActive}
                  className={`relative min-h-[38px] rounded-full px-3.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:px-4 sm:text-sm ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="projectFilterPill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="absolute inset-0 -z-10 rounded-full border border-[rgba(34,211,238,0.40)] bg-[rgba(34,211,238,0.12)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <article
            key={project.id}
            data-cursor="view"
            className="card-enter flex"
            style={{ animationDelay: `${Math.min(index, 5) * 45}ms` }}
          >
            <GlassCard className="group flex h-full w-full flex-col gap-5 p-6">
              {/* Stretched native button for accessible full-card click + Enter/Space without nested interactive elements */}
              <button
                type="button"
                data-cursor="view"
                aria-label={`View details for ${project.title}`}
                onClick={(e) => openProject(project, e.currentTarget)}
                className="absolute inset-0 z-0 rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#22D3EE]"
              />

              <div className="pointer-events-none relative z-[1] aspect-[16/10] w-full rounded-[12px]">
                <GlowImage
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="h-full w-full"
                  overlay={
                    <div className="absolute right-3 top-3">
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
                    </div>
                  }
                />
              </div>

              <div className="pointer-events-none relative z-[1] flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {project.title}
                  </h3>
                  {project.updatedLabel && (
                    <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                      {project.updatedLabel}
                    </span>
                  )}
                </div>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} accent="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
                  <div className="pointer-events-auto relative z-10 flex flex-wrap items-center gap-3">
                    <NeonButton
                      variant="secondary"
                      size="sm"
                      href={project.liveUrl}
                      external={project.liveUrl !== "#"}
                      onClick={(e) => e.stopPropagation()}
                      ariaLabel={`Open live site for ${project.title}`}
                    >
                      <ExternalLink
                        className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 group-hover/btn:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                      <span>Live</span>
                    </NeonButton>

                    {project.githubUrl && (
                      <NeonButton
                        variant="ghost"
                        size="sm"
                        href={project.githubUrl}
                        external
                        onClick={(e) => e.stopPropagation()}
                        ariaLabel={`View GitHub repository for ${project.title}`}
                      >
                        <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>GitHub</span>
                      </NeonButton>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="ml-auto text-xs font-medium text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                  >
                    Details
                  </span>
                </div>
              </div>
            </GlassCard>
          </article>
        ))}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={closeProject}
        returnFocusTo={triggerRef.current}
      />
    </section>
  );
}
