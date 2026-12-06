import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SCREENSHOTS_DIR, DEMO_DIR } from "./demo-state.mjs";

const localFfprobe = path.join(os.homedir(), ".local/bin/ffprobe");
const FFPROBE = process.env.FFPROBE || (fs.existsSync(localFfprobe) ? localFfprobe : "ffprobe");

export const EXPECTED_SCREENSHOTS = [
  "app-console-hosts.png",
  "app-console-hosts-light.png",
  "app-console-splits.png",
  "app-console-drawers.png",
  "app-files.png",
  "app-keys-certs.png",
  "app-ai-live.png",
  "app-ai-reports.png",
  "app-settings-ai.png",
  "app-settings-appearance.png",
  "app-palette.png",
  "app-history.png",
  "teams-home.png",
  "teams-grant.png",
  "teams-audit.png",
  "teams-members.png",
];

export const EXPECTED_VIDEOS = [
  "hero-ai-handoff",
  "console-overview",
  "teams-share",
  "cli-overview",
  "ai-claude-deploy",
  "ai-claude-tunnels-handoff",
  "ai-claude-guardrails",
];

function probeJson(filePath) {
  const out = execFileSync(
    FFPROBE,
    [
      "-v",
      "error",
      "-print_format",
      "json",
      "-show_streams",
      "-show_format",
      filePath,
    ],
    { encoding: "utf8" },
  );
  return JSON.parse(out);
}

function readPngDims(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24 || buf.toString("ascii", 1, 4) !== "PNG") {
    throw new Error("Invalid PNG header");
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

export function verifyMedia() {
  const errors = [];
  let totalPngBytes = 0;
  let totalVideoBytes = 0;
  let totalPosterBytes = 0;

  console.log("\n=== Verifying 16 Desktop Screenshots ===");
  for (const name of EXPECTED_SCREENSHOTS) {
    const file = path.join(SCREENSHOTS_DIR, name);
    if (!fs.existsSync(file)) {
      errors.push(`Missing screenshot: ${name}`);
      continue;
    }
    const bytes = fs.statSync(file).size;
    totalPngBytes += bytes;
    if (bytes < 5000) {
      errors.push(`Screenshot too small (${bytes} B): ${name}`);
      continue;
    }
    try {
      const { width, height } = readPngDims(file);
      if (width !== 1440 || height !== 900) {
        errors.push(`Unexpected PNG dimensions for ${name}: ${width}x${height} (expected 1440x900)`);
      }
      console.log(`  OK  ${name.padEnd(30)} ${width}x${height}  ${(bytes / 1024).toFixed(1).padStart(6)} KB`);
    } catch (e) {
      errors.push(`Corrupt PNG ${name}: ${e.message}`);
    }
  }

  console.log("\n=== Verifying 7 Demo Videos + Posters ===");
  for (const base of EXPECTED_VIDEOS) {
    const mp4 = path.join(DEMO_DIR, `${base}.mp4`);
    const jpg = path.join(DEMO_DIR, `${base}.jpg`);

    if (!fs.existsSync(mp4)) {
      errors.push(`Missing video: ${base}.mp4`);
      continue;
    }
    if (!fs.existsSync(jpg)) {
      errors.push(`Missing poster: ${base}.jpg`);
      continue;
    }

    const mp4Bytes = fs.statSync(mp4).size;
    const jpgBytes = fs.statSync(jpg).size;
    totalVideoBytes += mp4Bytes;
    totalPosterBytes += jpgBytes;

    if (mp4Bytes === 0) errors.push(`Empty video: ${base}.mp4`);
    if (mp4Bytes > 1.5 * 1024 * 1024) {
      errors.push(`Video exceeds 1.5 MB limit (${(mp4Bytes / 1024 / 1024).toFixed(2)} MB): ${base}.mp4`);
    }
    if (jpgBytes < 3000) errors.push(`Poster too small (${jpgBytes} B): ${base}.jpg`);

    try {
      const info = probeJson(mp4);
      const vStream = (info.streams || []).find((s) => s.codec_type === "video");
      if (!vStream) {
        errors.push(`No video stream in ${base}.mp4`);
        continue;
      }
      const codec = vStream.codec_name;
      const pixFmt = vStream.pix_fmt;
      const duration = Number(info.format?.duration || vStream.duration || 0);
      if (codec !== "h264") errors.push(`${base}.mp4 codec is '${codec}', expected 'h264'`);
      if (pixFmt !== "yuv420p") errors.push(`${base}.mp4 pix_fmt is '${pixFmt}', expected 'yuv420p'`);
      if (!(duration > 3.0)) errors.push(`${base}.mp4 duration is ${duration.toFixed(2)}s (expected > 3s)`);

      console.log(
        `  OK  ${(base + ".mp4").padEnd(30)} ${vStream.width}x${vStream.height}  ${codec}/${pixFmt}  ${duration.toFixed(1).padStart(5)}s  ${(mp4Bytes / 1024).toFixed(1).padStart(6)} KB  (poster ${(jpgBytes / 1024).toFixed(1)} KB)`,
      );
    } catch (e) {
      errors.push(`ffprobe failed for ${base}.mp4: ${e.message}`);
    }
  }

  console.log("\n=== Summary ===");
  console.log(`  Screenshots: ${EXPECTED_SCREENSHOTS.length} files (${(totalPngBytes / 1024 / 1024).toFixed(2)} MB total)`);
  console.log(`  Videos:      ${EXPECTED_VIDEOS.length} MP4s (${(totalVideoBytes / 1024 / 1024).toFixed(2)} MB total)`);
  console.log(`  Posters:     ${EXPECTED_VIDEOS.length} JPGs (${(totalPosterBytes / 1024).toFixed(1)} KB total)`);

  if (errors.length > 0) {
    console.error("\nVerification FAILED:");
    for (const err of errors) console.error(`  - ${err}`);
    process.exitCode = 1;
    return false;
  }
  console.log("\nAll 16 screenshots and 7 video+poster pairs verified cleanly.");
  return true;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  verifyMedia();
}
