"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import GlowImage from "@/components/GlowImage";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";
import {
  projectFilters,
  projectsData,
  type ProjectCategory,
} from "@/data/projectsData";

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState<"All" | ProjectCategory>(
    "All",
  );
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    selectedFilter === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedFilter);

  return (
    <section
      aria-label="Projects and initiatives"
      className="mx-auto flex w-full max-w-6xl flex-col gap-10"
    >
      {/* Header & Filter Toggle */}
      <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00F0FF]">
            Featured Work &amp; Impact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-neon-gradient">Projects &amp; Initiatives</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
            Software engineering builds, campus tech events, and community
            welfare programs led with collaboration and purpose.
          </p>
        </div>

        {/* Animated Filter Pill Bar */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1.5 backdrop-blur-xl"
        >
          {projectFilters.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                aria-pressed={isActive}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] sm:text-sm ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#00F0FF]/50 bg-gradient-to-r from-[#00F0FF]/25 via-[#A855F7]/25 to-[#FF2BD6]/25 shadow-[0_0_18px_rgba(0,240,255,0.28)]"
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20, scale: 0.97 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96 }
              }
              transition={{
                duration: 0.32,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <GlassCard
                rounded="3xl"
                tilt
                className="flex w-full flex-col gap-5 p-5 sm:p-6"
              >
                {/* Thumbnail enforcing Global Image Rule */}
                <div className="relative aspect-[16/10] w-full">
                  <GlowImage
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    rounded="2xl"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full"
                    overlay={
                      <div className="absolute right-3 top-3">
                        <Badge
                          accent={
                            project.category === "Tech" ? "cyan" : "magenta"
                          }
                          interactive={false}
                        >
                          {project.category}
                        </Badge>
                      </div>
                    }
                  />
                </div>

                {/* Text Content */}
                <div className="flex flex-1 flex-col">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Tech / Topic Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tag}
                        accent={
                          tagIndex % 3 === 0
                            ? "cyan"
                            : tagIndex % 3 === 1
                              ? "purple"
                              : "magenta"
                        }
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                    <NeonButton
                      variant="secondary"
                      size="sm"
                      href={project.liveUrl}
                      external={project.liveUrl !== "#"}
                      ariaLabel={`View live details for ${project.title}`}
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#00F0FF]" />
                      <span>Live</span>
                    </NeonButton>

                    <NeonButton
                      variant="ghost"
                      size="sm"
                      href={project.githubUrl}
                      external={project.githubUrl !== "#"}
                      ariaLabel={`View GitHub repository for ${project.title}`}
                    >
                      <Github className="h-3.5 w-3.5 text-[#A855F7]" />
                      <span>GitHub</span>
                    </NeonButton>
                  </div>
                </div>
              </GlassCard>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
