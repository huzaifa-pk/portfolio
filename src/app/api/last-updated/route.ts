import { execSync } from "node:child_process";
import { NextResponse } from "next/server";
import { siteConfig } from "@/data/siteConfig";

interface GitHubCommitItem {
  sha?: string;
  html_url?: string;
  commit?: {
    committer?: {
      date?: string;
    };
    author?: {
      date?: string;
    };
  };
}

function resolveGitHubRepo(): string {
  const fromEnv = process.env.GITHUB_REPO?.trim();
  if (fromEnv) return fromEnv;

  const owner = process.env.VERCEL_GIT_REPO_OWNER?.trim();
  const slug = process.env.VERCEL_GIT_REPO_SLUG?.trim();
  if (owner && slug) return `${owner}/${slug}`;

  const fromPublic = process.env.NEXT_PUBLIC_GITHUB_REPO?.trim();
  if (fromPublic) return fromPublic;

  return siteConfig.githubRepo.trim();
}

function readLocalGitTimestamp(): string | null {
  try {
    const out = execSync("git log -1 --format=%cI", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    return out || null;
  } catch {
    return null;
  }
}

/**
 * GET /api/last-updated
 * Returns the latest update timestamp from GitHub commits (when a repo is
 * configured or auto-detected via Vercel / git remote), falling back to local
 * git log or the build timestamp.
 */
export async function GET() {
  const repo = resolveGitHubRepo();

  if (repo && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) {
    try {
      const headers: HeadersInit = {
        Accept: "application/vnd.github+json",
      };
      if (process.env.GITHUB_TOKEN?.trim()) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
      }

      const res = await fetch(
        `https://api.github.com/repos/${repo}/commits?per_page=1`,
        {
          headers,
          next: { revalidate: 300 },
        },
      );

      if (res.ok) {
        const commits = (await res.json()) as GitHubCommitItem[];
        const latest = commits[0];
        const commitDate =
          latest?.commit?.committer?.date ?? latest?.commit?.author?.date;

        if (commitDate) {
          return NextResponse.json(
            {
              ok: true,
              updatedAt: commitDate,
              source: "github" as const,
              commitSha: latest.sha ? latest.sha.slice(0, 7) : null,
              commitUrl: latest.html_url ?? `https://github.com/${repo}`,
              repo,
            },
            { status: 200 },
          );
        }
      }
    } catch {
      // Fall through to local git / build fallback
    }
  }

  const localGitDate = readLocalGitTimestamp();
  if (localGitDate) {
    return NextResponse.json(
      {
        ok: true,
        updatedAt: localGitDate,
        source: "git" as const,
        commitSha: null,
        commitUrl: null,
        repo: repo || null,
      },
      { status: 200 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      updatedAt:
        process.env.NEXT_PUBLIC_GIT_COMMIT_DATE || new Date().toISOString(),
      source: "build" as const,
      commitSha: null,
      commitUrl: null,
      repo: repo || null,
    },
    { status: 200 },
  );
}
