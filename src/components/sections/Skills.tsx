"use client";

import { motion, useReducedMotion } from "framer-motion";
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
import {
  hobbiesData,
  languagesData,
  skillCategories,
  type HobbyItem,
  type SkillAccent,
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

const iconAccentClasses: Record<SkillAccent, string> = {
  cyan: "border-[#00F0FF]/28 bg-[#00F0FF]/[0.08] text-[#00F0FF]",
  purple: "border-[#A855F7]/28 bg-[#A855F7]/[0.09] text-[#A855F7]",
  magenta: "border-[#E879F9]/26 bg-[#E879F9]/[0.08] text-[#E879F9]",
};

const barGradientClasses: Record<SkillAccent, string> = {
  cyan: "from-[#00F0FF] to-[#38BDF8]",
  purple: "from-[#8B5CF6] to-[#C084FC]",
  magenta: "from-[#A855F7] to-[#E879F9]",
};

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Skills, languages, and hobbies"
      className="mx-auto flex w-full max-w-6xl flex-col gap-12"
    >
      {/* Header */}
      <div className="text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A855F7]">
          Capabilities &amp; Interests
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-neon-gradient">
            Skills, Languages &amp; Hobbies
          </span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Blending software engineering fundamentals with structured project
          management, multilingual communication, and creative interests.
        </p>
      </div>

      {/* Categorized Skills Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {skillCategories.map((category, categoryIndex) => {
          const Icon = categoryIcons[category.id] ?? Code2;
          return (
            <motion.div
              key={category.id}
              initial={
                prefersReducedMotion ? undefined : { opacity: 0, y: 18 }
              }
              animate={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.45, delay: categoryIndex * 0.08 }}
            >
              <GlassCard
                rounded="3xl"
                tilt
                className="flex h-full flex-col gap-5 p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
                      iconAccentClasses[category.accent]
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, scale: 0.92 }
                      }
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 1, scale: 1 }
                      }
                      transition={{
                        duration: 0.28,
                        delay: categoryIndex * 0.05 + skillIndex * 0.03,
                      }}
                    >
                      <Badge accent={category.accent}>{skill}</Badge>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Languages Section */}
      <div>
        <h3 className="mb-6 flex items-center gap-2.5 font-display text-xl font-bold text-white sm:text-2xl">
          <Globe className="h-5 w-5 text-[#00F0FF]" />
          <span>Languages</span>
        </h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {languagesData.map((lang, index) => (
            <motion.div
              key={lang.id}
              initial={
                prefersReducedMotion ? undefined : { opacity: 0, y: 16 }
              }
              animate={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
            >
              <GlassCard tilt className="flex h-full flex-col gap-3.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-white">
                    {lang.name}
                  </h4>
                  <Badge accent={lang.accent} interactive={false}>
                    {lang.badge}
                  </Badge>
                </div>

                <p className="text-xs text-slate-400">{lang.proficiency}</p>

                {/* Animated Proficiency Bar */}
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div
                    initial={
                      prefersReducedMotion ? undefined : { scaleX: 0 }
                    }
                    animate={
                      prefersReducedMotion ? undefined : { scaleX: 1 }
                    }
                    transition={{
                      duration: 0.85,
                      delay: 0.25 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      width: `${lang.level}%`,
                      transformOrigin: "left",
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${
                      barGradientClasses[lang.accent]
                    }`}
                  />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hobbies Section */}
      <div>
        <h3 className="mb-6 flex items-center gap-2.5 font-display text-xl font-bold text-white sm:text-2xl">
          <Heart className="h-5 w-5 text-[#A855F7]" />
          <span>Hobbies &amp; Interests</span>
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hobbiesData.map((hobby, index) => {
            const Icon = hobbyIcons[hobby.icon];
            return (
              <motion.div
                key={hobby.id}
                initial={
                  prefersReducedMotion ? undefined : { opacity: 0, y: 16 }
                }
                animate={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.4, delay: 0.3 + index * 0.07 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -5 }
                }
              >
                <GlassCard tilt className="flex h-full flex-col gap-3 p-5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                      iconAccentClasses[hobby.accent]
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-white">
                    {hobby.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {hobby.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
