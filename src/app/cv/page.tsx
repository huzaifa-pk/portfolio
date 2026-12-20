import type { Metadata } from "next";
import { Github, Globe, Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { educationItems } from "@/data/educationData";
import { certifications, professionalExperience } from "@/data/experienceData";
import { siteConfig } from "@/data/siteConfig";
import { hobbiesData, languagesData, skillCategories } from "@/data/skillsData";
import {
  fundraisingHighlight,
  volunteerImpactCards,
  volunteerTimeline,
} from "@/data/volunteerData";

export const metadata: Metadata = {
  title: "Muhammad Huzaifa — CV",
  description: "Printable A4 Curriculum Vitae for Muhammad Huzaifa.",
};

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-2.5">
      <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F172A]">
        {title}
      </h2>
      <div className="mt-1 h-[2px] w-full rounded-full bg-gradient-to-r from-[#0891B2] via-[#7C3AED] to-transparent" />
    </div>
  );
}

export default function CvPage() {
  const awardsAndHighlights = volunteerImpactCards;

  return (
    <div className="cv-print-root min-h-screen bg-slate-200 py-6 print:bg-white print:py-0">
      <article
        className="mx-auto flex h-[297mm] w-[210mm] overflow-hidden bg-white text-slate-900 shadow-2xl print:shadow-none"
        style={{
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        }}
      >
        {/* LEFT SIDEBAR (~32% width, deep dark #0A0A0F) */}
        <aside className="flex w-[32%] shrink-0 flex-col gap-6 bg-[#0A0A0F] px-5 py-7 text-slate-100">
          {/* Natural Head-and-Shoulders Photo (original JPG, NOT cutout) */}
          <div className="flex flex-col items-center">
            <div className="rounded-2xl bg-gradient-to-br from-[#00F0FF]/70 via-[#8B5CF6]/60 to-[#00F0FF]/40 p-[2px] shadow-[0_0_16px_rgba(0,240,255,0.2)]">
              <div className="h-[118px] w-[108px] overflow-hidden rounded-[14px] bg-[#0F172A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={siteConfig.cvPhoto}
                  alt={siteConfig.profileAlt}
                  className="h-full w-full object-cover object-[50%_10%]"
                />
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#00F0FF]">
              Contact
            </h3>
            <div className="mt-1 mb-2 h-px w-full bg-gradient-to-r from-[#00F0FF]/50 to-transparent" />
            <ul className="space-y-1.5 text-[8.6px] leading-snug text-slate-300">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3 w-3 shrink-0 text-[#00F0FF]" />
                <span className="break-all">{siteConfig.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#00F0FF]" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-start gap-2">
                <Linkedin className="mt-0.5 h-3 w-3 shrink-0 text-[#A855F7]" />
                <span className="break-all">
                  linkedin.com/in/muhammad-huzaifa-pafiast
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Github className="mt-0.5 h-3 w-3 shrink-0 text-[#A855F7]" />
                <span>github.com/huzaifa-pk</span>
              </li>
              <li className="flex items-start gap-2">
                <Instagram className="mt-0.5 h-3 w-3 shrink-0 text-[#00F0FF]" />
                <span>@huzaifa_m_h</span>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="flex items-center gap-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#00F0FF]">
              <Globe className="h-3 w-3" />
              Languages
            </h3>
            <div className="mt-1 mb-2 h-px w-full bg-gradient-to-r from-[#00F0FF]/50 to-transparent" />
            <div className="space-y-2 text-[8.6px]">
              {languagesData.map((lang) => (
                <div key={lang.id}>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{lang.name}</span>
                    <span className="text-[7.8px] text-cyan-300">
                      {lang.badge}
                    </span>
                  </div>
                  <div className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#8B5CF6]"
                      style={{ width: `${lang.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-display text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#00F0FF]">
              Skills
            </h3>
            <div className="mt-1 mb-2 h-px w-full bg-gradient-to-r from-[#00F0FF]/50 to-transparent" />
            <div className="space-y-2.5">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <p className="mb-1 text-[8px] font-semibold uppercase tracking-wider text-slate-400">
                    {cat.id === "technical"
                      ? "Core SE & Coursework"
                      : cat.id === "management"
                        ? "Management & Leadership"
                        : "Professional"}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-white/12 bg-white/[0.06] px-1.5 py-[2px] text-[7.3px] leading-tight text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hobbies */}
          <div className="pt-1">
            <h3 className="font-display text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#00F0FF]">
              Hobbies
            </h3>
            <div className="mt-1 mb-2 h-px w-full bg-gradient-to-r from-[#00F0FF]/50 to-transparent" />
            <div className="flex flex-wrap gap-1.5">
              {hobbiesData.map((hobby) => (
                <span
                  key={hobby.id}
                  className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-2 py-[2px] text-[7.6px] text-purple-100"
                >
                  {hobby.title}
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN CONTENT (~68% width, crisp white) */}
        <main className="flex flex-1 flex-col gap-3.5 px-6 py-6 text-slate-800">
          {/* Header */}
          <header>
            <h1
              className="font-display text-[28px] font-bold leading-none tracking-tight"
              style={{
                background:
                  "linear-gradient(105deg, #0891B2 0%, #7C3AED 70%, #9333EA 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {siteConfig.name}
            </h1>
            <p className="mt-1.5 text-[9.2px] font-semibold tracking-wide text-slate-600">
              {siteConfig.title}
            </p>
            <p className="mt-2 text-[8.8px] leading-[1.45] text-slate-600">
              {siteConfig.bio}
            </p>
          </header>

          {/* Professional Experience */}
          <section>
            <SectionHeading title="Professional Experience" />
            <div className="space-y-2.5">
              {professionalExperience.map((item) => (
                <div key={item.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[10.5px] font-bold text-slate-900">
                      {item.role}
                    </h3>
                    <span className="shrink-0 font-mono text-[8px] font-medium text-slate-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-[8.2px] text-slate-500">
                    <span className="font-medium text-[#0891B2]">
                      {item.organization}
                    </span>
                    {" · "}
                    {item.location}
                  </p>
                  <p className="mt-0.5 text-[8.4px] leading-[1.4] text-slate-700">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <SectionHeading title="Education" />
            <div className="space-y-2">
              {educationItems.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-[10px] font-bold text-slate-900">
                        {edu.degree}
                      </h3>
                      <p className="text-[8.3px] text-slate-600">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="shrink-0 text-right font-mono text-[7.8px] font-medium text-slate-500">
                      {edu.period}
                    </span>
                  </div>
                  {edu.coursework && edu.coursework.length > 0 && (
                    <p className="mt-0.5 text-[7.7px] leading-snug text-slate-500">
                      <span className="font-semibold text-slate-700">
                        Relevant Coursework:{" "}
                      </span>
                      {edu.coursework.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <SectionHeading title="Certifications (Coursera)" />
            <div className="grid grid-cols-1 gap-1.5">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-start justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/80 px-2.5 py-1.5"
                >
                  <div className="min-w-0">
                    <p className="font-display text-[9px] font-bold leading-snug text-slate-900">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-[7.8px] leading-snug text-slate-500">
                      {cert.focus}
                    </p>
                  </div>
                  <span className="shrink-0 text-[7.6px] font-semibold text-[#7C3AED]">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Volunteer & Leadership */}
          <section>
            <SectionHeading title="Volunteer & Leadership" />

            {/* Compact Collective Fundraising Highlight */}
            <div className="mb-2 flex items-center justify-between rounded-md border border-[#0891B2]/30 bg-gradient-to-r from-[#ECFEFF] to-[#F5F3FF] px-3 py-1.5">
              <span className="text-[8.4px] font-bold text-slate-800">
                {fundraisingHighlight.label}:{" "}
                <span className="text-[#0891B2]">
                  {fundraisingHighlight.prefix}
                  {fundraisingHighlight.value}
                  {fundraisingHighlight.suffix}
                </span>
              </span>
              <span className="font-mono text-[7.8px] font-semibold text-[#7C3AED]">
                {fundraisingHighlight.period}
              </span>
            </div>

            <div className="space-y-2">
              {volunteerTimeline.map((item) => (
                <div key={item.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[9.6px] font-bold text-slate-900">
                      {item.role}
                      <span className="font-medium text-[#7C3AED]">
                        {" "}
                        · {item.organization}
                      </span>
                    </h3>
                    <span className="shrink-0 font-mono text-[7.7px] font-medium text-slate-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[8px] leading-[1.35] text-slate-600">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Awards & Key Impact */}
          <section>
            <SectionHeading title="Awards & Key Impact" />
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
              {awardsAndHighlights.map((item) => (
                <div key={item.id} className="text-[8px] leading-snug">
                  <p className="font-bold text-slate-900">{item.title}</p>
                  <p className="text-[7.5px] text-slate-600">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Quote */}
          <footer className="mt-auto border-t border-slate-200 pt-2 text-center">
            <p className="font-display text-[8.4px] font-semibold tracking-wider text-slate-500">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </footer>
        </main>
      </article>
    </div>
  );
}
