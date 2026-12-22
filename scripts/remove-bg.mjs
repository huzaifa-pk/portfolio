/**
 * Automatic background removal script (Node.js)
 * Uses @imgly/background-removal-node (step 1) + sharp (step 2) in separate
 * processes so their bundled libvips DLL versions never collide on Windows.
 *
 * Usage:
 *   npm run remove-bg
 *   (or: node scripts/remove-bg.mjs)
 *
 * Reads:  public/images/profile-original.jpg
 * Writes: public/images/profile.png   (transparent PNG, trimmed, max 1200px wide)
 *         public/images/profile.webp  (optimized WebP with alpha)
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const INPUT_PATH = path.join(ROOT, "public", "images", "profile-original.jpg");
const TEMP_CUTOUT = path.join(ROOT, "public", "images", ".profile-raw-cutout.png");
const OUTPUT_FULL_PNG = path.join(ROOT, "public", "images", "profile-full.png");
const OUTPUT_PNG = path.join(ROOT, "public", "images", "profile.png");
const OUTPUT_WEBP = path.join(ROOT, "public", "images", "profile.webp");
const MAX_WIDTH = 1200;
const CROP_HEIGHT_RATIO = 0.57; // Head-to-mid-chest crop matching the hero frame
const ALPHA_FLOOR = 32; // Drop faint invisible haze so CSS drop-shadow stays crisp
const ALPHA_RAMP_TOP = 96; // Gently tighten semi-transparent edge wisps (32..96 -> 0..96)

function keepLargestComponent(rgba, width, height) {
  const total = width * height;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let bestCount = 0;
  let bestSeed = -1;

  for (let i = 0; i < total; i++) {
    if (visited[i] || rgba[i * 4 + 3] < ALPHA_FLOOR) continue;
    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    visited[i] = 1;

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % width;
      const y = (idx - x) / width;

      if (x > 0) {
        const n = idx - 1;
        if (!visited[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
      if (x < width - 1) {
        const n = idx + 1;
        if (!visited[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
      if (y > 0) {
        const n = idx - width;
        if (!visited[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
      if (y < height - 1) {
        const n = idx + width;
        if (!visited[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
    }

    if (tail > bestCount) {
      bestCount = tail;
      bestSeed = i;
    }
  }

  if (bestSeed === -1) return;

  // Mark pixels belonging to the single largest component
  const keep = new Uint8Array(total);
  let head = 0;
  let tail = 0;
  queue[tail++] = bestSeed;
  keep[bestSeed] = 1;

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) {
      const n = idx - 1;
      if (!keep[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
        keep[n] = 1;
        queue[tail++] = n;
      }
    }
    if (x < width - 1) {
      const n = idx + 1;
      if (!keep[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
        keep[n] = 1;
        queue[tail++] = n;
      }
    }
    if (y > 0) {
      const n = idx - width;
      if (!keep[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
        keep[n] = 1;
        queue[tail++] = n;
      }
    }
    if (y < height - 1) {
      const n = idx + width;
      if (!keep[n] && rgba[n * 4 + 3] >= ALPHA_FLOOR) {
        keep[n] = 1;
        queue[tail++] = n;
      }
    }
  }

  let removed = 0;
  for (let i = 0; i < total; i++) {
    if (!keep[i] && rgba[i * 4 + 3] > 0) {
      rgba[i * 4 + 3] = 0;
      removed++;
    }
  }
  console.log(`Connected-component cleanup removed ${removed} detached pixels.`);
}

async function runSegment() {
  const { removeBackground } = await import("@imgly/background-removal-node");
  console.log(`Reading input portrait: ${INPUT_PATH}`);
  const inputBuffer = await fs.readFile(INPUT_PATH);
  const inputBlob = new Blob([inputBuffer], { type: "image/jpeg" });

  console.log("Running @imgly/background-removal-node (model: medium)...");
  const resultBlob = await removeBackground(inputBlob, {
    model: "medium",
    output: { format: "image/png", quality: 1 },
    progress: (key, current, total) => {
      if (total > 0) {
        const pct = Math.round((current / total) * 100);
        if (pct === 0 || pct === 50 || pct === 100) {
          console.log(`  [${key}] ${pct}%`);
        }
      }
    },
  });

  const cutoutBuffer = Buffer.from(await resultBlob.arrayBuffer());
  await fs.mkdir(path.dirname(TEMP_CUTOUT), { recursive: true });
  await fs.writeFile(TEMP_CUTOUT, cutoutBuffer);
  console.log(`Raw cutout written (${Math.round(cutoutBuffer.length / 1024)} KB).`);
}

async function runPostProcess() {
  const { default: sharp } = await import("sharp");
  const cutoutBuffer = await fs.readFile(TEMP_CUTOUT);

  const { data, info } = await sharp(cutoutBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const cleaned = Buffer.from(data);
  for (let i = 3; i < cleaned.length; i += 4) {
    const a = cleaned[i];
    if (a < ALPHA_FLOOR) {
      cleaned[i] = 0;
    } else if (a < ALPHA_RAMP_TOP) {
      cleaned[i] = Math.round(
        ((a - ALPHA_FLOOR) / (ALPHA_RAMP_TOP - ALPHA_FLOOR)) * ALPHA_RAMP_TOP,
      );
    }
  }

  keepLargestComponent(cleaned, info.width, info.height);

  const processed = sharp(cleaned, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 10 })
    .resize({ width: MAX_WIDTH, withoutEnlargement: true });

  await fs.mkdir(path.dirname(OUTPUT_PNG), { recursive: true });

  const fullBuffer = await processed
    .clone()
    .png({ compressionLevel: 9, effort: 8 })
    .toBuffer();
  await fs.writeFile(OUTPUT_FULL_PNG, fullBuffer);

  const meta = await sharp(fullBuffer).metadata();
  const cropHeight = Math.max(
    1,
    Math.round((meta.height ?? 1) * CROP_HEIGHT_RATIO),
  );
  const cropped = sharp(fullBuffer).extract({
    left: 0,
    top: 0,
    width: meta.width ?? 1,
    height: cropHeight,
  });

  const pngInfo = await cropped
    .clone()
    .png({ compressionLevel: 9, effort: 8 })
    .toFile(OUTPUT_PNG);

  const webpInfo = await cropped
    .clone()
    .webp({ quality: 90, alphaQuality: 95, effort: 6 })
    .toFile(OUTPUT_WEBP);

  await fs.rm(TEMP_CUTOUT, { force: true });

  console.log(
    `Saved full cutout ${OUTPUT_FULL_PNG} (${meta.width}x${meta.height}, ${Math.round(
      fullBuffer.length / 1024,
    )} KB)`,
  );
  console.log(
    `Saved cropped ${OUTPUT_PNG} (${pngInfo.width}x${pngInfo.height}, ${Math.round(
      pngInfo.size / 1024,
    )} KB)`,
  );
  console.log(
    `Saved cropped ${OUTPUT_WEBP} (${webpInfo.width}x${webpInfo.height}, ${Math.round(
      webpInfo.size / 1024,
    )} KB)`,
  );
}

function runSubstep(flag) {
  const res = spawnSync(process.execPath, [__filename, flag], {
    stdio: "inherit",
    cwd: ROOT,
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

async function main() {
  const mode = process.argv[2];
  if (mode === "--segment") {
    await runSegment();
    return;
  }
  if (mode === "--postprocess") {
    await runPostProcess();
    return;
  }

  runSubstep("--segment");
  runSubstep("--postprocess");
  const bake = spawnSync(
    process.execPath,
    [path.join(__dirname, "bake-portrait.mjs")],
    { stdio: "inherit", cwd: ROOT },
  );
  if (bake.status !== 0) {
    process.exit(bake.status ?? 1);
  }
}

main().catch((err) => {
  console.error("Background removal failed:", err);
  process.exit(1);
});
