export type TabId =
  | "home"
  | "experience"
  | "volunteer"
  | "projects"
  | "skills"
  | "gallery"
  | "contact";

export interface StatItem {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface AwardItem {
  title: string;
  org: string;
  year?: string;
}

export interface SocialLink {
  id: "email" | "linkedin" | "github" | "instagram";
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface TabMeta {
  id: TabId;
  label: string;
}

/**
 * ============================================================
 * SITE CONFIGURATION — EDIT YOUR PERSONAL DETAILS HERE
 * ============================================================
 * Swap your hero cutout portrait by replacing:
 *   public/images/profile.png
 * (or changing `profileImage` below to another file in /public).
 * Swap your CV PDF by running `npm run cv` (updates public/Muhammad_Huzaifa_CV.pdf).
 */
export const siteConfig = {
  name: "Muhammad Huzaifa",
  title:
    "Software Engineering Student | Project Management | Technology & Community Leadership",
  rotatingRoles: [
    "Software Engineering Student",
    "Project Management",
    "Community Leadership",
  ],
  bio: "Software Engineering undergraduate passionate about building technology-driven solutions, managing impactful projects, and creating meaningful change through leadership and collaboration.",
  location: "Haripur, Pakistan",
  tagline: "Driven By Purpose, Guided by Service",
  // Linked GitHub repository URL for the build-time footer commit chip
  repoUrl: "https://github.com/huzaifa-pk/portfolio",
  // Pre-baked rim-light transparent WebP cutout (updated by `npm run remove-bg`)
  profileImage: "/images/profile-cutout.webp",
  profileAlt: "Portrait of Muhammad Huzaifa",
  // Natural photo used on the printable /cv page
  cvPhoto: "/images/profile-original.jpg",
  cvPath: "/Muhammad_Huzaifa_CV.pdf",
  cvFilename: "Muhammad_Huzaifa_CV.pdf",
  // Set to false to disable the desktop Cyber Neon custom cursor
  customCursor: true,
  email: "muhammadhuzaifaaw@gmail.com",
  closingLine:
    "Open to meaningful collaborations, technology projects, internships, academic opportunities, and professional connections.",
  // Update these URLs with your exact profile handles if needed
  socials: [
    {
      id: "email",
      label: "Email",
      handle: "muhammadhuzaifaaw@gmail.com",
      href: "mailto:muhammadhuzaifaaw@gmail.com",
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/muhammad-huzaifa-pafiast",
      href: "https://www.linkedin.com/in/muhammad-huzaifa-pafiast/",
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      handle: "huzaifa-pk",
      href: "https://github.com/huzaifa-pk",
      external: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@huzaifa_m_h",
      href: "https://www.instagram.com/huzaifa_m_h",
      external: true,
    },
  ] satisfies SocialLink[],
  // Home page stats (fundraising highlight lives exclusively on the Volunteer tab)
  stats: [
    {
      value: 36,
      suffix: "+",
      label: "Events Organized",
      sublabel: "Tech & community",
    },
    {
      value: 500,
      suffix: "+",
      label: "Volunteers",
      sublabel: "Mobilized & led",
    },
    {
      value: 4,
      suffix: "+",
      label: "Collaborations",
      sublabel: "Institutional & community",
    },
  ] satisfies StatItem[],
  awards: [
    {
      title: "Best Ambassador Award",
      org: "International Students Convention and Expo 2026",
    },
    {
      title: "Most Active Society Award",
      org: "PAF-IAST Welfare Society",
    },
  ] satisfies AwardItem[],
  tabs: [
    { id: "home", label: "Home" },
    { id: "experience", label: "Experience" },
    { id: "volunteer", label: "Volunteer" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ] satisfies TabMeta[],
};
