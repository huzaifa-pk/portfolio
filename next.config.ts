import { execSync } from "node:child_process";
import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

function execGit(cmd: string): string {
  try {
    return execSync(cmd, { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "";
  }
}

function resolveCommitMeta(): {
  shortSha: string;
  fullSha: string;
  lastUpdated: string;
} {
  const fullSha =
    process.env.VERCEL_GIT_COMMIT_SHA?.trim() || execGit("git rev-parse HEAD");
  const shortSha = fullSha
    ? fullSha.slice(0, 7)
    : execGit("git rev-parse --short HEAD");

  const isoDate =
    execGit("git log -1 --format=%cI") || new Date().toISOString();
  const parsed = new Date(isoDate);
  const lastUpdated = Number.isNaN(parsed.getTime())
    ? ""
    : new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(parsed);

  return { shortSha, fullSha, lastUpdated };
}

const { shortSha, fullSha, lastUpdated } = resolveCommitMeta();

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_COMMIT_SHA: shortSha,
    NEXT_PUBLIC_COMMIT_FULL_SHA: fullSha,
    NEXT_PUBLIC_LAST_UPDATED: lastUpdated,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default withBundleAnalyzer(nextConfig);
