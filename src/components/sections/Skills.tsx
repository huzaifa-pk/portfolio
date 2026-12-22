"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  ChefHat,
  Code2,
  Compass,
  Globe,
  Heart,
  Users,
  type LucideIcon,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { useInViewPause } from "@/components/ui/useInViewPause";
import {
  hobbiesData,
  languagesData,
  skillCategories,
  type HobbyItem,
} from "@/data/skillsData";

const categoryIcons: Record<string, LucideIcon> = {
  technical: Code2,
  management: Briefcase,
  professional: Users,
};

const hobbyIcons: Record<HobbyItem["icon"], LucideIcon> = {
  cooking: ChefHat,
  reading: BookOpen,
  adventure: Compass,
  events: CalendarDays,
};

const MARQUEE_ITEMS = skillCategories.flatMap((c) => c.skills);

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const marqueePaused = useInViewPause(marqueeRef);
  const badgesPaused = useInViewPause(badgesRef);

  return (
    <section
      aria-label="Skills, languages, and hobbies"
      className="flex flex-col gap-12"
    >
      <SectionHeader
        eyebrow="Capabilities & Interests"
        title="Skills, Languages & Hobbies"
        description="Core software engineering coursework paired with project management, multilingual communication, and creative interests."
      />

      {/* Horizontal pausable marquee strip (transform only, paused on hover & off-screen) */}
      <div
        ref={marqueeRef}
        data-paused={marqueePaused ? "true" : "false"}
        aria-label="Core skills marquee"
        className="marquee-container glass-faux relative overflow-hidden rounded-[12px] py-3"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent)",
        }}
      >
        <div className="marquee-track flex items-center gap-3 px-3">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="glass-faux-chip shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Skill Categories with staggered float paused off-screen */}
      <div
        ref={badgesRef}
        data-paused={badgesPaused ? "true" : "false"}
        className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6"
      >
        {skillCategories.map((category, categoryIndex) => {
          const Icon = categoryIcons[category.id] ?? Code2;
          return (
            <div
              key={category.id}
              className="card-enter h-full"
              style={{ animationDelay: `${Math.min(categoryIndex, 5) * 45}ms` }}
            >
              <GlassCard className="flex h-full flex-col gap-5 p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04] text-[var(--accent)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className={`inline-flex transition-transform duration-200 hover:-translate-y-0.5 ${
                        prefersReducedMotion ? "" : "animate-float-gentle"
                      }`}
                      style={{
                        animationDelay: `${((categoryIndex * 3 + skillIndex) % 6) * 0.55}s`,
                      }}
                    >
                      <Badge
                        accent={category.accent}
                        className="transition-colors hover:border-[var(--border-hover)]"
                      >
                        {skill}
                      </Badge>
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>

      {/* Languages */}
      <div>
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
          <Globe className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
          <span>Languages</span>
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {languagesData.map((lang, index) => (
            <div
              key={lang.id}
              className="card-enter h-full"
              style={{ animationDelay: `${Math.min(index, 5) * 45}ms` }}
            >
              <GlassCard className="flex h-full flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {lang.name}
                  </h4>
                  <Badge accent={lang.accent}>{lang.badge}</Badge>
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  {lang.proficiency}
                </p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className={`h-full rounded-full ${
                      lang.accent === "cyan"
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--text-secondary)]"
                    }`}
                    style={{ width: `${lang.level}%` }}
                  />
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>

      {/* Hobbies */}
      <div>
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
          <Heart className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
          <span>Hobbies & Interests</span>
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {hobbiesData.map((hobby, index) => {
            const Icon = hobbyIcons[hobby.icon];
            return (
              <div
                key={hobby.id}
                className="card-enter h-full"
                style={{ animationDelay: `${Math.min(index, 5) * 45}ms` }}
              >
                <GlassCard className="flex h-full flex-col gap-3 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04] text-[var(--accent)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {hobby.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {hobby.description}
                  </p>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
