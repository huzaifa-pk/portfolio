export interface VolunteerRole {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  accent: "cyan" | "neutral";
}

export interface ImpactCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  kind: "Award" | "Initiative" | "Event";
}

/**
 * ============================================================
 * VOLUNTEER & LEADERSHIP DATA — EDIT HERE
 * ============================================================
 * Strictly separated from professional work (`experienceData.ts`).
 */
export const fundraisingHighlight = {
  label: "Collective Fundraising",
  prefix: "approx. PKR ",
  value: 2,
  suffix: " Million",
  period: "2025–2026",
  detail:
    "Raised collectively through student-led welfare drives, relief efforts, and community initiatives across PAF-IAST Welfare Society.",
};

export const volunteerTimeline: VolunteerRole[] = [
  {
    id: "pws-vp",
    role: "Vice President",
    organization: "PAF-IAST Welfare Society (PWS)",
    period: "Since January 2026",
    summary:
      "Leading society operations, volunteer mobilization, fundraising campaigns, and campus-wide social welfare programs.",
    accent: "cyan",
  },
  {
    id: "pws-admin-director",
    role: "Director Admin Affairs",
    organization: "PAF-IAST Welfare Society (PWS)",
    period: "January 2025 – January 2026",
    summary:
      "Managed internal governance, volunteer scheduling, event documentation, and cross-wing administrative coordination.",
    accent: "neutral",
  },
  {
    id: "gdgoc-colead",
    role: "Co-Lead",
    organization: "GDGoC PAF-IAST",
    period: "Since September 2026",
    summary:
      "Co-leading Google Developer Groups on Campus to drive technical workshops, developer outreach, and collaborative community events.",
    accent: "cyan",
  },
  {
    id: "gdgoc-md",
    role: "Managing Director",
    organization: "GDGoC PAF-IAST",
    period: "November 2025 – June 2026",
    summary:
      "Directed operational execution, logistics, partner coordination, and team delivery for developer events and chapter activities.",
    accent: "neutral",
  },
  {
    id: "paf-iast-ambassador",
    role: "PAF-IAST Student Ambassador",
    organization: "Official Institute Delegations & Events",
    period: "Ongoing",
    summary:
      "Representing PAF-IAST during official delegations, conventions, expos, and institutional ceremonies with professionalism and hospitality.",
    accent: "cyan",
  },
];

export const volunteerImpactCards: ImpactCard[] = [
  {
    id: "best-ambassador",
    title: "Best Ambassador Award",
    subtitle: "International Students Convention and Expo 2026",
    description:
      "Recognized for outstanding representation, delegation leadership, and student engagement at the international convention.",
    kind: "Award",
  },
  {
    id: "most-active-society",
    title: "Most Active Society Award",
    subtitle: "PAF-IAST Welfare Society (PWS)",
    description:
      "Awarded for sustained campus impact, active volunteer mobilization, and consistent social welfare initiatives.",
    kind: "Award",
  },
  {
    id: "project-rahmat",
    title: "Project Rahmat",
    subtitle: "Orphaned Children Support Initiative",
    description:
      "Community welfare initiative supporting orphaned children through organized assistance, fundraising, and community contributions.",
    kind: "Initiative",
  },
  {
    id: "breast-cancer-symposium",
    title: "Breast Cancer Awareness Symposium 2026",
    subtitle: "PAF-IAST · ~150 Students & 20 Faculty",
    description:
      "Organized an impactful health awareness symposium fostering dialogue, education, and community outreach on campus.",
    kind: "Event",
  },
  {
    id: "devfest-haripur-2026",
    title: "DevFest Haripur 2026",
    subtitle: "GDG Live Pakistan × GDGoC PAF-IAST",
    description:
      "Contributed to event coordination, community engagement, and participant experience for Haripur's flagship developer conference.",
    kind: "Event",
  },
];
