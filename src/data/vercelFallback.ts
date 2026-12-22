export interface VercelProjectItem {
  id: string;
  name: string;
  title: string;
  description: string;
  framework: string;
  liveUrl: string;
  githubUrl: string | null;
  updatedAt: string;
  image: string;
  tags: string[];
  isPinned: boolean;
}

/**
 * Generates a crisp, deterministic Cyber Neon monogram placeholder SVG data URI
 * when a Vercel project does not have a custom screenshot/override image.
 */
export function buildProjectPlaceholder(title: string, seed = 0): string {
  const initials = title
    .replace(/[^A-Za-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("") || "VP";

  const accentA = seed % 2 === 0 ? "#22D3EE" : "#A855F7";
  const accentB = seed % 2 === 0 ? "#A855F7" : "#22D3EE";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" fill="none">
    <defs>
      <radialGradient id="g1" cx="0.22" cy="0.28" r="0.65">
        <stop offset="0%" stop-color="${accentA}" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="g2" cx="0.82" cy="0.78" r="0.6">
        <stop offset="0%" stop-color="${accentB}" stop-opacity="0.20"/>
        <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ln" x1="180" y1="120" x2="620" y2="380" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${accentA}"/>
        <stop offset="100%" stop-color="${accentB}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="#09090B"/>
    <rect width="800" height="500" fill="url(#g1)"/>
    <rect width="800" height="500" fill="url(#g2)"/>
    <rect x="44" y="44" width="712" height="412" rx="20" stroke="#F4F4F5" stroke-opacity="0.08" stroke-width="1.5"/>
    <circle cx="400" cy="236" r="88" fill="#18181B" stroke="url(#ln)" stroke-width="2"/>
    <text x="400" y="258" text-anchor="middle" fill="#F4F4F5" font-family="Inter, Arial, sans-serif" font-size="60" font-weight="700" letter-spacing="2">${initials}</text>
    <text x="400" y="382" text-anchor="middle" fill="#A1A1AA" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="500" letter-spacing="3">DEPLOYED ON VERCEL</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Last-known live Vercel projects snapshot used automatically when
 * `VERCEL_TOKEN` is missing or the Vercel REST API cannot be reached.
 * Updated from team `muhammad-huzaifas-projects-9716d0f3`.
 */
export const vercelFallbackProjects: VercelProjectItem[] = [
  {
    id: "prj_eq5kQmM6dIyseGbF5QGW6QiWOYFr",
    name: "pws-certificate-portal",
    title: "PWS Certificate Portal",
    description:
      "Digital certificate verification and issuance portal built for PAF-IAST Welfare Society events, enabling fast credential lookup and distribution.",
    framework: "Vite",
    liveUrl: "https://pws-certificate-portal.vercel.app",
    githubUrl: null,
    updatedAt: "2026-12-17T18:46:10.048Z",
    image: buildProjectPlaceholder("PWS Certificate Portal", 0),
    tags: ["Vite", "Web App", "Welfare Society"],
    isPinned: true,
  },
  {
    id: "prj_yn687kmC9XoB5MkNr9wi4OAkoNR5",
    name: "sehat-erp",
    title: "Sehat ERP",
    description:
      "Healthcare resource planning and management web application designed around structured workflows, records, and operational clarity.",
    framework: "Web App",
    liveUrl: "https://sehat-erp.vercel.app",
    githubUrl: null,
    updatedAt: "2026-12-13T19:42:27.442Z",
    image: buildProjectPlaceholder("Sehat ERP", 1),
    tags: ["Healthcare", "ERP", "Web App"],
    isPinned: true,
  },
];
