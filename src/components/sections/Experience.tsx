import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import TimelineItem, { TimelineRail } from "@/components/ui/TimelineItem";
import { educationItems } from "@/data/educationData";
import { certifications, professionalExperience } from "@/data/experienceData";

export default function Experience() {
  return (
    <section
      aria-label="Professional experience, education, and certifications"
      className="flex flex-col gap-12"
    >
      <SectionHeader
        eyebrow="Professional Track"
        title="Experience & Education"
        description="Internships, academic qualifications, and verified certifications. Volunteer and society leadership roles are kept separately in the Volunteer tab."
      />

      {/* Professional Experience */}
      <div>
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
          <Briefcase className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
          <span>Professional Experience</span>
        </h3>

        <div className="relative pl-6 sm:pl-8">
          <TimelineRail />
          <div className="flex flex-col gap-4">
            {professionalExperience.map((item, index) => (
              <TimelineItem
                key={item.id}
                index={index}
                highlight={item.accent === "cyan"}
              >
                <GlassCard className="p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {item.role}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                        {item.organization}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {item.location}
                      </p>
                    </div>
                    <Badge accent={item.accent} className="w-fit font-mono">
                      {item.period}
                    </Badge>
                  </div>

                  <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} accent="neutral">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </GlassCard>
              </TimelineItem>
            ))}
          </div>
        </div>
      </div>

      {/* Education */}
      <div>
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
          <GraduationCap className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
          <span>Education</span>
        </h3>

        <div className="relative pl-6 sm:pl-8">
          <TimelineRail />
          <div className="flex flex-col gap-4">
            {educationItems.map((edu, index) => (
              <TimelineItem
                key={edu.id}
                index={index}
                highlight={edu.accent === "cyan"}
              >
                <GlassCard className="flex flex-col gap-4 p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-secondary)]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      <Badge accent={edu.accent}>{edu.status}</Badge>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="border-t border-[var(--border)] pt-4">
                      <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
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
              </TimelineItem>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div>
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
          <Award className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
          <span>Certifications</span>
          <span className="font-mono text-xs font-normal uppercase tracking-wider text-[var(--text-muted)]">
            Coursera
          </span>
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className="card-enter h-full"
              style={{ animationDelay: `${Math.min(index, 5) * 40}ms` }}
            >
              <GlassCard className="flex h-full flex-col gap-3 p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04] text-[var(--accent)]">
                    <Award className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <Badge accent="neutral">{cert.issuer}</Badge>
                </div>
                <h4 className="font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cert.focus}
                </p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
