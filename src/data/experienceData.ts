export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  tags: string[];
  accent: "cyan" | "neutral";
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  credentialUrl?: string;
}

/**
 * ============================================================
 * PROFESSIONAL EXPERIENCE & CERTIFICATIONS — EDIT HERE
 * ============================================================
 * Keep this file strictly for professional roles & certifications.
 * Volunteer and student society roles live in `src/data/volunteerData.ts`.
 */
export const professionalExperience: ExperienceEntry[] = [
  {
    id: "hcdo-pm-intern",
    role: "Project Management Intern",
    organization: "Human Capital Development Office (HCDO), PAF-IAST",
    location: "Haripur, Pakistan",
    period: "June – September 2026",
    summary:
      "Supported planning, scheduling, documentation, and cross-team coordination for institutional development initiatives at the Human Capital Development Office.",
    tags: ["Project Planning", "Coordination", "Stakeholder Reporting"],
    accent: "cyan",
  },
  {
    id: "glaxit-bd-intern",
    role: "Business Development Intern",
    organization: "Glaxit",
    location: "Taxila Cantt, Pakistan",
    period: "June – September 2025",
    summary:
      "Assisted with client outreach, partnership research, relationship management, and proposal preparation to support business growth efforts.",
    tags: ["Business Development", "Client Relations", "Research"],
    accent: "neutral",
  },
];

export const certifications: CertificationEntry[] = [
  {
    id: "coursera-google-dm",
    title: "Google Digital Marketing & E-Commerce",
    issuer: "Coursera",
    focus: "Digital strategy, analytics, customer funnels & e-commerce",
  },
  {
    id: "coursera-rm-bd",
    title: "Relationship Management and Business Development",
    issuer: "Coursera",
    focus: "Stakeholder trust, client growth & strategic partnerships",
  },
  {
    id: "coursera-ai-everyone",
    title: "AI For Everyone",
    issuer: "Coursera",
    focus: "AI fundamentals, workflow opportunities & responsible adoption",
  },
];
