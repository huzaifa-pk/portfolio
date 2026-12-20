"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import { educationItems } from "@/data/educationData";
import { certifications, professionalExperience } from "@/data/experienceData";

function TimelineRail() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? undefined : { scaleY: 0 }}
      animate={prefersReducedMotion ? undefined : { scaleY: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "top" }}
      className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[#00F0FF]/70 via-[#8B5CF6]/60 to-[#A855F7]/30 sm:left-[9px]"
    />
  );
}

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Professional experience, education, and certifications"
      className="mx-auto flex w-full max-w-6xl flex-col gap-12"
    >
      {/* Header */}
      <div className="text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00F0FF]">
          Professional Track
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-neon-gradient">Experience &amp; Education</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Internships, academic qualifications, and verified industry
          certifications. (Volunteer and society leadership roles are showcased
          separately in the Volunteer tab.)
        </p>
      </div>

      {/* Professional Experience Timeline */}
      <div>
        <h3 className="mb-6 flex items-center gap-2.5 font-display text-xl font-bold text-white sm:text-2xl">
          <Briefcase className="h-5 w-5 text-[#00F0FF]" />
          <span>Professional Experience</span>
        </h3>

        <div className="relative pl-6 sm:pl-8">
          <TimelineRail />
          <div className="flex flex-col gap-5">
            {professionalExperience.map((item, index) => {
              const isCyan = item.accent === "cyan";
              return (
                <motion.div
                  key={item.id}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, x: -16 }
                  }
                  animate={
                    prefersReducedMotion ? undefined : { opacity: 1, x: 0 }
                  }
                  transition={{ duration: 0.45, delay: 0.08 + index * 0.09 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#050505] sm:-left-[28px] sm:h-4 sm:w-4 ${
                      isCyan
                        ? "bg-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.65)]"
                        : "bg-[#A855F7] shadow-[0_0_10px_rgba(168,85,247,0.65)]"
                    }`}
                  />

                  <GlassCard tilt rounded="3xl" className="p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h4 className="font-display text-lg font-bold text-white sm:text-xl">
                          {item.role}
                        </h4>
                        <p className="mt-0.5 text-sm font-medium text-cyan-200/90">
                          {item.organization}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {item.location}
                        </p>
                      </div>
                      <Badge
                        accent={isCyan ? "cyan" : "purple"}
                        interactive={false}
                        className="w-fit font-mono"
                      >
                        {item.period}
                      </Badge>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge
                          key={tag}
                          accent={isCyan ? "cyan" : "purple"}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Education Timeline */}
      <div>
        <h3 className="mb-6 flex items-center gap-2.5 font-display text-xl font-bold text-white sm:text-2xl">
          <GraduationCap className="h-5 w-5 text-[#A855F7]" />
          <span>Education</span>
        </h3>

        <div className="relative pl-6 sm:pl-8">
          <TimelineRail />
          <div className="flex flex-col gap-5">
            {educationItems.map((edu, index) => {
              const isCyan = edu.accent === "cyan";
              return (
                <motion.div
                  key={edu.id}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, x: -16 }
                  }
                  animate={
                    prefersReducedMotion ? undefined : { opacity: 1, x: 0 }
                  }
                  transition={{ duration: 0.45, delay: 0.2 + index * 0.09 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#050505] sm:-left-[28px] sm:h-4 sm:w-4 ${
                      isCyan
                        ? "bg-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.65)]"
                        : "bg-[#A855F7] shadow-[0_0_10px_rgba(168,85,247,0.65)]"
                    }`}
                  />

                  <GlassCard tilt className="flex flex-col gap-3.5 p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <h4 className="font-display text-base font-bold text-white sm:text-lg">
                          {edu.degree}
                        </h4>
                        <p className="mt-1 text-sm text-slate-300">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                        <Badge
                          accent={isCyan ? "cyan" : "purple"}
                          interactive={false}
                        >
                          {edu.status}
                        </Badge>
                        <span className="font-mono text-xs text-slate-400">
                          {edu.period}
                        </span>
                      </div>
                    </div>

                    {edu.coursework && edu.coursework.length > 0 && (
                      <div className="border-t border-white/10 pt-3">
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          Relevant Coursework
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <Badge key={course} accent="cyan">
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certifications (Coursera) */}
      <div>
        <h3 className="mb-6 flex items-center gap-2.5 font-display text-xl font-bold text-white sm:text-2xl">
          <Award className="h-5 w-5 text-[#00F0FF]" />
          <span>Certifications</span>
          <span className="font-mono text-xs font-normal uppercase tracking-wider text-slate-400">
            (Coursera)
          </span>
        </h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={
                prefersReducedMotion ? undefined : { opacity: 0, y: 18 }
              }
              animate={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.42, delay: 0.3 + index * 0.08 }}
            >
              <GlassCard tilt className="flex h-full flex-col gap-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00F0FF]/28 bg-[#00F0FF]/[0.08] text-[#00F0FF]">
                    <Award className="h-5 w-5" />
                  </span>
                  <Badge accent={index % 2 === 0 ? "cyan" : "purple"} interactive={false}>
                    {cert.issuer}
                  </Badge>
                </div>
                <h4 className="font-display text-base font-bold leading-snug text-white">
                  {cert.title}
                </h4>
                <p className="text-xs leading-relaxed text-slate-400">
                  {cert.focus}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
