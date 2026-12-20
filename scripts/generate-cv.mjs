/**
 * Automated CV PDF generator using playwright-core + local Chrome/Edge.
 * Renders the print-optimized `/cv` route to `public/Muhammad_Huzaifa_CV.pdf`.
 *
 * Usage:
 *   npm run cv
 *   (or: node scripts/generate-cv.mjs)
 */

import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const OUTPUT_PDF = path.join(ROOT, "public", "Muhammad_Huzaifa_CV.pdf");

const DEFAULT_PORT = 3000;
const FALLBACK_PORT = 3099;

async function isServerReady(url) {
  try {
    const res = await fetch(url, { method: "GET" });
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForServer(url, timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (await isServerReady(url)) return true;
    await new Promise((r) => setTimeout(r, 600));
  }
  return false;
}

async function launchBrowser() {
  const channels = ["chrome", "msedge"];
  for (const channel of channels) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch {
      // Try next channel
    }
  }
  const executablePath = process.env.CHROME_PATH;
  if (executablePath) {
    return await chromium.launch({ executablePath, headless: true });
  }
  throw new Error(
    "Could not launch Chrome or Edge. Set CHROME_PATH env variable to a Chromium binary.",
  );
}

async function main() {
  let tempServer = null;
  let targetUrl = `http://127.0.0.1:${DEFAULT_PORT}/cv`;

  if (!(await isServerReady(targetUrl))) {
    targetUrl = `http://127.0.0.1:${FALLBACK_PORT}/cv`;
    console.log(`Starting temporary Next.js server on port ${FALLBACK_PORT}...`);
    const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
    tempServer = spawn(process.execPath, [nextBin, "start", "-p", String(FALLBACK_PORT)], {
      cwd: ROOT,
      stdio: "inherit",
    });

    const ready = await waitForServer(targetUrl);
    if (!ready) {
      tempServer.kill();
      throw new Error(
        `Temporary server did not become ready at ${targetUrl}. Run "npm run build" first.`,
      );
    }
  }

  let browser = null;
  try {
    console.log(`Rendering ${targetUrl} to PDF...`);
    browser = await launchBrowser();
    const page = await browser.newPage({
      viewport: { width: 1200, height: 1697 },
      deviceScaleFactor: 2,
    });

    await page.goto(targetUrl, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.querySelectorAll("img"));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
              }),
        ),
      );
    });

    await page.emulateMedia({ media: "print" });
    await fs.mkdir(path.dirname(OUTPUT_PDF), { recursive: true });
    await page.pdf({
      path: OUTPUT_PDF,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
    });

    const stats = await fs.stat(OUTPUT_PDF);
    console.log(
      `Saved ${OUTPUT_PDF} (${Math.round(stats.size / 1024)} KB)`,
    );
  } finally {
    if (browser) await browser.close();
    if (tempServer) tempServer.kill();
  }
}

main().catch((err) => {
  console.error("CV generation failed:", err);
  process.exit(1);
});
