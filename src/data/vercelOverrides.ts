export interface VercelProjectOverride {
  title?: string;
  description?: string;
  image?: string;
  framework?: string;
  tags?: string[];
}

export interface VercelOverridesConfig {
  /** Project names to hide from the portfolio */
  hidden: string[];
  /** Project names pinned to the top (in display order) */
  pinned: string[];
  /** Case-insensitive substrings excluded by default */
  excludePatterns: string[];
  /** Optional custom metadata keyed by exact Vercel project name */
  overrides: Record<string, VercelProjectOverride>;
}

/**
 * ============================================================
 * VERCEL PROJECTS OVERRIDES — CUSTOMIZE DISPLAY HERE
 * ============================================================
 * Hide, pin, rename, add custom descriptions, or assign custom
 * images (e.g. "/projects/my-app.png") on top of live Vercel API data.
 */
export const vercelOverrides: VercelOverridesConfig = {
  // Hide the portfolio itself and excluded projects so they do not list inside Projects
  hidden: ["portfolio", "ict-lab-task-08", "huzaifa-cv", "coursora.pk"],
  // Pinned projects appear first in this exact order
  pinned: ["pws-certificate-portal", "sehat-erp"],
  // Default exclusion substrings (case-insensitive)
  excludePatterns: ["test", "demo", "copy", "backup"],
  overrides: {
    "pws-certificate-portal": {
      title: "PWS Certificate Portal",
      description:
        "Digital certificate verification and issuance portal built for PAF-IAST Welfare Society events, enabling fast credential lookup and distribution.",
      framework: "Vite",
      tags: ["Vite", "Web App", "Welfare Society"],
    },
    "sehat-erp": {
      title: "Sehat ERP",
      description:
        "Healthcare resource planning and management web application designed around structured workflows, records, and operational clarity.",
      framework: "Web App",
      tags: ["Healthcare", "ERP", "Web App"],
    },
  },
};
