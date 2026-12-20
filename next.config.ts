import { execSync } from "node:child_process";
import type { NextConfig } from "next";

function readGitCommitDate(): string {
  try {
    const out = execSync("git log -1 --format=%cI", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    if (out) return out;
  } catch {
    // Not a git repository yet — fall back to build timestamp
  }
  return new Date().toISOString();
}

function readGitHubRepo(): string {
  if (process.env.GITHUB_REPO?.trim()) {
    return process.env.GITHUB_REPO.trim();
  }
  if (
    process.env.VERCEL_GIT_REPO_OWNER?.trim() &&
    process.env.VERCEL_GIT_REPO_SLUG?.trim()
  ) {
    return `${process.env.VERCEL_GIT_REPO_OWNER.trim()}/${process.env.VERCEL_GIT_REPO_SLUG.trim()}`;
  }
  try {
    const remote = execSync("git remote get-url origin", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    const match = remote.match(/github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/i);
    if (match?.[1]) return match[1];
  } catch {
    // No git remote configured yet
  }
  return "";
}

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_GIT_COMMIT_DATE: readGitCommitDate(),
    NEXT_PUBLIC_GITHUB_REPO: readGitHubRepo(),
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
