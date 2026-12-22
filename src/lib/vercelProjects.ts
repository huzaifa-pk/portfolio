import {
  buildProjectPlaceholder,
  vercelFallbackProjects,
  type VercelProjectItem,
} from "@/data/vercelFallback";
import { vercelOverrides } from "@/data/vercelOverrides";

interface VercelApiProject {
  id: string;
  name: string;
  framework?: string | null;
  updatedAt?: number;
  targets?: {
    production?: {
      alias?: string[];
      url?: string;
    };
  };
}

interface VercelProjectsResponse {
  projects?: VercelApiProject[];
}

const FRAMEWORK_LABELS: Record<string, string> = {
  nextjs: "Next.js",
  vite: "Vite",
  "create-react-app": "React",
  astro: "Astro",
  vue: "Vue",
  nuxtjs: "Nuxt",
  svelte: "Svelte",
  remix: "Remix",
  static: "Static",
};

function formatTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatFramework(framework: string | null | undefined): string {
  if (!framework) return "Web App";
  const key = framework.toLowerCase();
  return FRAMEWORK_LABELS[key] ?? formatTitle(framework);
}

function shouldExclude(name: string): boolean {
  const lower = name.toLowerCase();
  if (vercelOverrides.hidden.some((h) => h.toLowerCase() === lower)) {
    return true;
  }
  return vercelOverrides.excludePatterns.some((pattern) =>
    lower.includes(pattern.toLowerCase()),
  );
}

function applyOverridesAndSort(
  items: VercelProjectItem[],
): VercelProjectItem[] {
  const filtered = items.filter((item) => !shouldExclude(item.name));

  const enriched = filtered.map((item, idx) => {
    const custom = vercelOverrides.overrides[item.name];
    const title = custom?.title ?? item.title;
    const pinnedIndex = vercelOverrides.pinned.indexOf(item.name);

    return {
      ...item,
      title,
      description: custom?.description ?? item.description,
      framework: custom?.framework ?? item.framework,
      tags: custom?.tags ?? item.tags,
      image: custom?.image ?? (item.image || buildProjectPlaceholder(title, idx)),
      isPinned: pinnedIndex !== -1,
    };
  });

  return enriched.sort((a, b) => {
    const pinA = vercelOverrides.pinned.indexOf(a.name);
    const pinB = vercelOverrides.pinned.indexOf(b.name);
    if (pinA !== -1 && pinB !== -1) return pinA - pinB;
    if (pinA !== -1) return -1;
    if (pinB !== -1) return 1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

function pickProductionUrl(project: VercelApiProject): string | null {
  const aliases = project.targets?.production?.alias ?? [];
  const preferred =
    aliases.find((alias) => !alias.endsWith(".vercel.app")) ?? aliases[0];
  const raw = preferred ?? project.targets?.production?.url ?? null;
  if (!raw) return null;
  return raw.startsWith("http") ? raw : `https://${raw}`;
}

/**
 * Server-only helper to fetch live projects from the Vercel REST API with ISR caching.
 * NEVER import this module into a `"use client"` component — `VERCEL_TOKEN` stays server-side.
 */
export async function getVercelProjects(): Promise<VercelProjectItem[]> {
  const token = process.env.VERCEL_TOKEN?.trim();
  const teamId = process.env.VERCEL_TEAM_ID?.trim();

  if (!token) {
    console.warn(
      "[Vercel Projects] VERCEL_TOKEN is not set — using src/data/vercelFallback.ts snapshot.",
    );
    return applyOverridesAndSort(vercelFallbackProjects);
  }

  try {
    const url = new URL("https://api.vercel.com/v9/projects");
    url.searchParams.set("limit", "50");
    if (teamId) {
      url.searchParams.set("teamId", teamId);
    }

    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.warn(
        `[Vercel Projects] Vercel API returned HTTP ${res.status} — falling back to snapshot.`,
      );
      return applyOverridesAndSort(vercelFallbackProjects);
    }

    const payload = (await res.json()) as VercelProjectsResponse;
    const rawProjects = payload.projects ?? [];

    const mapped: VercelProjectItem[] = [];
    rawProjects.forEach((project, idx) => {
      const liveUrl = pickProductionUrl(project);
      if (!liveUrl) return; // Only include projects with a live production domain

      const title = formatTitle(project.name);
      const framework = formatFramework(project.framework);

      mapped.push({
        id: project.id,
        name: project.name,
        title,
        description: `Live ${framework} application deployed on Vercel.`,
        framework,
        liveUrl,
        githubUrl: null,
        updatedAt: project.updatedAt
          ? new Date(project.updatedAt).toISOString()
          : new Date().toISOString(),
        image: buildProjectPlaceholder(title, idx),
        tags: [framework, "Vercel"],
        isPinned: false,
      });
    });

    if (mapped.length === 0) {
      console.warn(
        "[Vercel Projects] API returned no live production projects — using fallback snapshot.",
      );
      return applyOverridesAndSort(vercelFallbackProjects);
    }

    return applyOverridesAndSort(mapped);
  } catch (err) {
    console.warn(
      "[Vercel Projects] Failed to fetch from Vercel API — using fallback snapshot.",
      err instanceof Error ? err.message : err,
    );
    return applyOverridesAndSort(vercelFallbackProjects);
  }
}
