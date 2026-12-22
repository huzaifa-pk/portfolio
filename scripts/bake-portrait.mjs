/**
 * Bakes a subtle, single-pass cyan (#22D3EE) + faint purple (#A855F7) rim light
 * directly into `public/images/profile-cutout.webp` with 10% transparent headroom
 * above the hair so neither the rim light nor the hair ever clips at the edge.
 *
 * Usage:
 *   node scripts/bake-portrait.mjs
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const INPUT_PNG = path.join(ROOT, "public", "images", "profile.png");
const OUTPUT_WEBP = path.join(ROOT, "public", "images", "profile-cutout.webp");

const TARGET_W = 560;
const TARGET_H = 700;
const TOP_PAD = 70; // 10% transparent padding above the hair
const SIDE_PAD = 28; // side padding for baked rim light; bottom stays 0

async function main() {
  const basePng = await sharp(INPUT_PNG)
    .resize(TARGET_W, TARGET_H, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extend({
      top: TOP_PAD,
      left: SIDE_PAD,
      right: SIDE_PAD,
      bottom: 0,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const { data: alphaRaw, info } = await sharp(basePng)
    .extractChannel("alpha")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;

  const cyanBuf = Buffer.alloc(width * height * 4);
  const purpleBuf = Buffer.alloc(width * height * 4);

  for (let i = 0; i < width * height; i++) {
    const a = alphaRaw[i];
    const p = i * 4;
    cyanBuf[p] = 34;
    cyanBuf[p + 1] = 211;
    cyanBuf[p + 2] = 238;
    cyanBuf[p + 3] = Math.round(a * 0.65);

    purpleBuf[p] = 168;
    purpleBuf[p + 1] = 85;
    purpleBuf[p + 2] = 247;
    purpleBuf[p + 3] = Math.round(a * 0.28);
  }

  const tightCyanGlow = await sharp(cyanBuf, {
    raw: { width, height, channels: 4 },
  })
    .blur(2.5)
    .png()
    .toBuffer();

  const softPurpleGlow = await sharp(purpleBuf, {
    raw: { width, height, channels: 4 },
  })
    .blur(10)
    .png()
    .toBuffer();

  const result = await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      { input: softPurpleGlow, blend: "over" },
      { input: tightCyanGlow, blend: "over" },
      { input: basePng, blend: "over" },
    ])
    .webp({ quality: 86, alphaQuality: 92, effort: 6 })
    .toFile(OUTPUT_WEBP);

  console.log(
    `Baked ${OUTPUT_WEBP} (${result.width}x${result.height}, ${Math.round(
      result.size / 1024,
    )} KB)`,
  );
}

main().catch((err) => {
  console.error("Failed to bake portrait rim light:", err);
  process.exit(1);
});
