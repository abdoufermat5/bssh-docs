import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import {
  DESKTOP_DIR,
  SCREENSHOTS_DIR,
  DEMO_DIR,
  DEMO_RUN_ID,
  PENDING_FP,
  buildDemoInitScript,
  createDemoData,
} from "./demo-state.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require(path.join(DESKTOP_DIR, "node_modules/playwright"));

const PORT = Number(process.env.CAPTURE_PORT || 1429);
const BASE_URL = `http://127.0.0.1:${PORT}`;
const localFfmpeg = path.join(process.env.HOME || "", ".local/bin/ffmpeg");
const FFMPEG = process.env.FFMPEG || (localFfmpeg && fs.existsSync(localFfmpeg) ? localFfmpeg : "ffmpeg");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const ESC = "\x1b";
const BEL = "\x07";
const osc7 = (uri) => `${ESC}]7;${uri}${BEL}`;
const osc133 = (p) => `${ESC}]133;${p}${BEL}`;

const WEB_PROD_PTY = [
  `${osc7("file://web-prod/srv/app")}`,
  `${osc133("A")}\x1b[32mdeploy@web-prod\x1b[0m:\x1b[34m/srv/app\x1b[0m$ ${osc133("B")}systemctl status nginx --no-pager -n 4\r\n`,
  `${osc133("C")}\x1b[32m●\x1b[0m nginx.service - A high performance web server\r\n`,
  `     Loaded: loaded (/lib/systemd/system/nginx.service; enabled)\r\n`,
  `     Active: \x1b[1;32mactive (running)\x1b[0m since Sun 2026-11-29 09:50:12 UTC; 14min ago\r\n`,
  `   Main PID: 18422 (nginx)   Tasks: 5   Memory: 18.4M\r\n`,
  `${osc133("D;0")}`,
  `${osc133("A")}\x1b[32mdeploy@web-prod\x1b[0m:\x1b[34m/srv/app\x1b[0m$ ${osc133("B")}curl -sS http://127.0.0.1/healthz\r\n`,
  `${osc133("C")}{"status":"ok","version":"4.12.0","upstream":"127.0.0.1:8081","p99_ms":14.2}\r\n`,
  `${osc133("D;0")}`,
  `${osc133("A")}\x1b[32mdeploy@web-prod\x1b[0m:\x1b[34m/srv/app\x1b[0m$ ${osc133("B")}`,
].join("");

const DB_PROD_PTY = [
  `${osc7("file://db-prod/var/lib/postgresql")}`,
  `${osc133("A")}\x1b[36mpostgres@db-prod\x1b[0m:\x1b[34m~\x1b[0m$ ${osc133("B")}psql -c "SELECT state, count(*) FROM pg_stat_activity GROUP BY 1;"\r\n`,
  `${osc133("C")}        state        | count \r\n`,
  `---------------------+-------\r\n`,
  ` active              |     4\r\n`,
  ` idle                |    28\r\n`,
  ` idle in transaction |     0\r\n`,
  `(3 rows)\r\n`,
  `${osc133("D;0")}`,
  `${osc133("A")}\x1b[36mpostgres@db-prod\x1b[0m:\x1b[34m~\x1b[0m$ ${osc133("B")}pg_isready -h 127.0.0.1 -p 5432\r\n`,
  `${osc133("C")}127.0.0.1:5432 - \x1b[32maccepting connections\x1b[0m\r\n`,
  `${osc133("D;0")}`,
  `${osc133("A")}\x1b[36mpostgres@db-prod\x1b[0m:\x1b[34m~\x1b[0m$ ${osc133("B")}`,
].join("");

const API_EU_PTY = [
  `${osc7("file://api-eu/srv/api")}`,
  `${osc133("A")}\x1b[32mdeploy@api-eu\x1b[0m:\x1b[34m/srv/api\x1b[0m$ ${osc133("B")}uptime && df -h /srv\r\n`,
  `${osc133("C")} 10:04:18 up 42 days,  6:12,  1 user,  load average: 0.34, 0.29, 0.25\r\n`,
  `Filesystem      Size  Used Avail Use% Mounted on\r\n`,
  `/dev/nvme0n1p1  120G   41G   74G  36% /srv\r\n`,
  `${osc133("D;0")}`,
  `${osc133("A")}\x1b[32mdeploy@api-eu\x1b[0m:\x1b[34m/srv/api\x1b[0m$ ${osc133("B")}`,
].join("");

async function waitForServer(url, timeoutMs = 45_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await sleep(250);
  }
  throw new Error(`Timed out waiting for Vite dev server at ${url}`);
}

function startViteServer() {
  const viteBin = path.join(DESKTOP_DIR, "node_modules/.bin/vite");
  const child = spawn(viteBin, ["dev", "--port", String(PORT), "--strictPort", "--host", "127.0.0.1"], {
    cwd: DESKTOP_DIR,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
    env: { ...process.env, FORCE_COLOR: "0" },
  });
  let logs = "";
  child.stdout.on("data", (d) => {
    logs += d.toString();
  });
  child.stderr.on("data", (d) => {
    logs += d.toString();
  });
  return {
    child,
    getLogs: () => logs,
    stop: () => {
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch {
        try {
          child.kill("SIGTERM");
        } catch {}
      }
    },
  };
}

async function nav(page, label) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  await page.locator(".sidebar").getByLabel(new RegExp(`^${escaped}(,.*)?$`)).first().click();
}

async function waitAppReady(page) {
  await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
  await page.locator(".app-shell").waitFor({ state: "visible", timeout: 20_000 });
  await page.locator(".sidebar").waitFor({ state: "visible", timeout: 10_000 });
  await sleep(350);
}

async function feedLatestPtys(page, mapping) {
  await sleep(300);
  await page.evaluate((map) => {
    const calls = window.__IPC_CALLS("spawn_pty") || [];
    for (const c of calls) {
      const name = c.connectionName || c.connection_name;
      const sid = c.sessionId || c.session_id;
      if (sid && name && map[name]) {
        window.__MOCK_PTY_OUTPUT(sid, map[name]);
      }
    }
  }, mapping);
  await sleep(250);
}

function encodeWebmToMp4(webmPath, mp4Path, jpgPath, posterSec = 2.0) {
  execFileSync(
    FFMPEG,
    [
      "-y",
      "-i",
      webmPath,
      "-vf",
      "scale=1280:720:flags=lanczos",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "23",
      "-preset",
      "slow",
      "-movflags",
      "+faststart",
      "-an",
      mp4Path,
    ],
    { stdio: "pipe" },
  );
  execFileSync(
    FFMPEG,
    [
      "-y",
      "-ss",
      String(posterSec),
      "-i",
      mp4Path,
      "-vframes",
      "1",
      "-q:v",
      "3",
      jpgPath,
    ],
    { stdio: "pipe" },
  );
}

async function newDemoPage(browser, opts = {}, viewport = { width: 1440, height: 900 }) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    colorScheme: opts.theme === "light" ? "light" : "dark",
  });
  const page = await context.newPage();
  await page.addInitScript({ content: buildDemoInitScript(opts) });
  await waitAppReady(page);
  return { context, page };
}

async function captureScreenshots(browser) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  const shot = (name) => path.join(SCREENSHOTS_DIR, name);

  // 1. app-console-hosts.png — Dark theme with live session lamp, cloud route chips, Why this rank? open
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    // Connect web-prod so a live lamp appears on its row when we switch to Hosts tab
    await page.getByRole("button", { name: "Connect to web-prod", exact: true }).click();
    await sleep(300);
    await page.locator('[title="Hosts — the host list"]').click();
    await sleep(300);
    await page.getByRole("button", { name: "More actions for web-prod" }).click();
    await page.getByRole("menuitem", { name: "Why this rank?" }).click();
    await page.getByRole("dialog", { name: "Why this rank: web-prod" }).waitFor({ state: "visible" });
    await sleep(250);
    await page.screenshot({ path: shot("app-console-hosts.png") });
    console.log("  [PNG] app-console-hosts.png");
    await context.close();
  }

  // 2. app-console-hosts-light.png — Light theme Console host list
  {
    const { context, page } = await newDemoPage(browser, { theme: "light" });
    await sleep(250);
    await page.screenshot({ path: shot("app-console-hosts-light.png") });
    console.log("  [PNG] app-console-hosts-light.png");
    await context.close();
  }

  // 3. app-console-splits.png — Named colored Tab Groups + Split Screen terminal panes with OSC 133 output
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    await page.keyboard.press("Control+k");
    const palette = page.getByRole("dialog", { name: "Command palette" });
    await palette.waitFor({ state: "visible" });
    await palette.getByRole("combobox", { name: "Search commands" }).fill("Incident response");
    await palette.getByRole("option", { name: /Open workspace: Incident response/ }).click();
    await sleep(500);
    await feedLatestPtys(page, {
      "web-prod": WEB_PROD_PTY,
      "db-prod": DB_PROD_PTY,
      "api-eu": API_EU_PTY,
    });
    await sleep(300);
    await page.screenshot({ path: shot("app-console-splits.png") });
    console.log("  [PNG] app-console-splits.png");
    await context.close();
  }

  // 4. app-console-drawers.png — Console with Tunnels drawer open + New session / Workspaces menu visible
  {
    const { context, page } = await newDemoPage(browser, {
      theme: "dark",
      activeTunnels: ["tun-pg-prod", "tun-socks-bastion"],
    });
    // Start a session so the Console tab strip (with New session -> Workspaces) is active, then switch to Hosts
    await page.getByRole("button", { name: "Connect to web-prod", exact: true }).click();
    await sleep(300);
    await page.locator('[title="Hosts — the host list"]').click();
    await sleep(250);
    // Open Tunnels drawer
    await page.getByRole("button", { name: /^Tunnels/ }).click();
    await page.getByRole("complementary", { name: "Managed tunnels" }).waitFor({ state: "visible" });
    await sleep(200);
    // Open New session launcher on the left so Saved Workspaces are visible alongside the Tunnels drawer!
    await page.getByRole("button", { name: "New session" }).click();
    await sleep(250);
    await page.screenshot({ path: shot("app-console-drawers.png") });
    console.log("  [PNG] app-console-drawers.png");
    await context.close();
  }

  // 5. app-files.png — SFTP Files view
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    await nav(page, "Files");
    await sleep(300);
    // Select web-prod if a host selector is shown
    const selectTrigger = page.locator("main button, .workspace button").filter({ hasText: /Select a host|Choose a host/i }).first();
    if (await selectTrigger.isVisible().catch(() => false)) {
      await selectTrigger.click();
      await page.getByRole("option", { name: /web-prod/ }).first().click();
    } else {
      const hostItem = page.locator(".workspace").getByText("web-prod").first();
      if (await hostItem.isVisible().catch(() => false)) {
        await hostItem.click();
      }
    }
    await sleep(450);
    await page.screenshot({ path: shot("app-files.png") });
    console.log("  [PNG] app-files.png");
    await context.close();
  }

  // 6. app-keys-certs.png — Keys view with .pub copy & OpenSSH user certs
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    await nav(page, "Keys");
    await page.getByRole("columnheader", { name: "Certificate" }).waitFor({ state: "visible" });
    await sleep(250);
    await page.screenshot({ path: shot("app-keys-certs.png") });
    console.log("  [PNG] app-keys-certs.png");
    await context.close();
  }

  // 7. app-ai-live.png — AI Agents live feed with pending approval + Stop all + handoff takeover banner
  {
    const { context, page } = await newDemoPage(browser, {
      theme: "dark",
      includeAiLive: true,
      includeHandoff: true,
      includePendingApproval: true,
    });
    // Dismiss auto-opened modal so the full live AI view (handoffs + pending approval button + live feed + Stop all) shines
    const dlg = page.getByRole("dialog");
    if (await dlg.isVisible().catch(() => false)) {
      await page.keyboard.press("Escape");
      await sleep(200);
    }
    await nav(page, "AI agents");
    await page.getByRole("heading", { name: "AI agents", level: 1 }).waitFor({ state: "visible" });
    await sleep(300);
    await page.screenshot({ path: shot("app-ai-live.png") });
    console.log("  [PNG] app-ai-live.png");
    await context.close();
  }

  // 8. app-ai-reports.png — AI Reports view with search/filters & report details
  {
    const { context, page } = await newDemoPage(browser, {
      theme: "dark",
      includeAiLive: false,
    });
    await nav(page, "AI agents");
    await page.getByRole("button", { name: "Reports", exact: true }).click();
    await page.getByRole("list", { name: "Past runs" }).waitFor({ state: "visible" });
    await page.getByRole("list", { name: "Past runs" }).getByRole("button").first().click();
    await sleep(350);
    await page.screenshot({ path: shot("app-ai-reports.png") });
    console.log("  [PNG] app-ai-reports.png");
    await context.close();
  }

  // 9. app-settings-ai.png — Settings -> AI agents (policies + allow_tunnels + MCP clients)
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    await nav(page, "Settings");
    await page.getByRole("navigation", { name: "Settings sections" }).getByRole("button", { name: "AI agents" }).click();
    await page.getByRole("heading", { name: "Policies", level: 2 }).waitFor({ state: "visible" });
    // Scroll main pane slightly so Policies (with allow_tunnels) + Connected AI clients (MCP) are both nicely framed
    await page.evaluate(() => {
      const scroller = document.querySelector(".settings-content, .workspace main, .workspace");
      if (scroller) scroller.scrollTop = 210;
    });
    await sleep(250);
    await page.screenshot({ path: shot("app-settings-ai.png") });
    console.log("  [PNG] app-settings-ai.png");
    await context.close();
  }

  // 10. app-settings-appearance.png — Settings -> Appearance (Dark/Light + Density)
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    await nav(page, "Settings");
    await page.getByRole("navigation", { name: "Settings sections" }).getByRole("button", { name: "Appearance" }).click();
    await page.getByRole("radiogroup", { name: "Theme" }).waitFor({ state: "visible" });
    await sleep(250);
    await page.screenshot({ path: shot("app-settings-appearance.png") });
    console.log("  [PNG] app-settings-appearance.png");
    await context.close();
  }

  // 11. app-palette.png — Command palette open with ranked hosts & actions
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    await page.keyboard.press("Control+k");
    await page.getByRole("dialog", { name: "Command palette" }).waitFor({ state: "visible" });
    await sleep(250);
    await page.screenshot({ path: shot("app-palette.png") });
    console.log("  [PNG] app-palette.png");
    await context.close();
  }

  // 12. app-history.png — Session History view
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark" });
    await nav(page, "History");
    await sleep(300);
    await page.screenshot({ path: shot("app-history.png") });
    console.log("  [PNG] app-history.png");
    await context.close();
  }

  // 13-16. Teams views: teams-home.png, teams-members.png, teams-grant.png, teams-audit.png
  {
    const { context, page } = await newDemoPage(browser, { theme: "dark", teamsEnabled: true });
    await nav(page, "Teams");
    await page.getByRole("row", { name: /platform/ }).waitFor({ state: "visible" });
    await sleep(250);
    await page.screenshot({ path: shot("teams-home.png") });
    console.log("  [PNG] teams-home.png");

    await page.getByRole("button", { name: "platform", exact: true }).click();
    await page.getByRole("tab", { name: /Members & devices/ }).click();
    await page.getByRole("button", { name: "Verify and grant…" }).waitFor({ state: "visible" });
    await sleep(250);
    await page.screenshot({ path: shot("teams-members.png") });
    console.log("  [PNG] teams-members.png");

    await page.getByRole("button", { name: "Verify and grant…" }).click();
    const dialog = page.getByRole("dialog", { name: "Grant the platform key to a new device" });
    await dialog.waitFor({ state: "visible" });
    await dialog.getByLabel("Fingerprint sam@example.com sent you").fill(PENDING_FP);
    await dialog.getByLabel("I got this fingerprint from sam@example.com directly, not from this screen.").check();
    await sleep(250);
    await page.screenshot({ path: shot("teams-grant.png") });
    console.log("  [PNG] teams-grant.png");

    await page.keyboard.press("Escape");
    await sleep(200);
    await page.getByRole("tab", { name: "Audit log" }).click();
    await page.getByRole("status").filter({ hasText: "Verified on this device" }).waitFor({ state: "visible" });
    await sleep(250);
    await page.screenshot({ path: shot("teams-audit.png") });
    console.log("  [PNG] teams-audit.png");

    await context.close();
  }
}

async function recordDesktopVideo(browser, name, opts, posterSec, fn) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `bssh-vid-${name}-`));
  const viewport = { width: 1440, height: 810 }; // Exact 16:9 for crisp 1280x720 scaling
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    colorScheme: "dark",
    recordVideo: { dir: tmpDir, size: viewport },
  });
  const page = await context.newPage();
  await page.addInitScript({ content: buildDemoInitScript(opts) });
  await waitAppReady(page);
  await fn(page);
  const video = page.video();
  await context.close();
  const webmPath = await video.path();
  const mp4Path = path.join(DEMO_DIR, `${name}.mp4`);
  const jpgPath = path.join(DEMO_DIR, `${name}.jpg`);
  encodeWebmToMp4(webmPath, mp4Path, jpgPath, posterSec);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  const sizeKB = (fs.statSync(mp4Path).size / 1024).toFixed(0);
  console.log(`  [MP4] ${name}.mp4 (${sizeKB} KB) + ${name}.jpg`);
}

async function captureDesktopVideos(browser) {
  fs.mkdirSync(DEMO_DIR, { recursive: true });
  const demo = createDemoData();

  // Video 1: hero-ai-handoff.mp4
  await recordDesktopVideo(
    browser,
    "hero-ai-handoff",
    { theme: "dark", includeAiLive: true, includeHandoff: false, includePendingApproval: false },
    4.5,
    async (page) => {
      await nav(page, "AI agents");
      await page.getByRole("heading", { name: "AI agents", level: 1 }).waitFor({ state: "visible" });
      await sleep(1400);

      // Push pending change plan approval request live
      await page.evaluate(
        ([run, req]) => {
          window.__MOCK_EMIT("ai://runs", [{ ...run, pending: [req] }]);
          window.__MOCK_EMIT("ai://request", { run_id: run.run_id, request: req });
        },
        [demo.liveRun, demo.liveRun.pending[0]],
      );
      const modal = page.getByRole("dialog");
      await modal.waitFor({ state: "visible", timeout: 5000 });
      await sleep(2200);

      // Approve the change plan
      const approveBtn = modal.getByRole("button", { name: /^Approve/ }).first();
      await approveBtn.click();
      await page.evaluate(
        ([run]) => {
          window.__MOCK_EMIT("ai://runs", [{ ...run, calls: 6, pending: [] }]);
        },
        [demo.liveRun],
      );
      await sleep(1100);

      // Push handoff_session takeover request
      await page.evaluate((handoff) => {
        window.__MOCK_AI_HANDOFFS = [handoff];
        window.__MOCK_EMIT("ai-handoff", handoff);
      }, demo.sampleHandoff);
      const handoffs = page.getByRole("region", { name: "Agent handoffs" });
      await handoffs.waitFor({ state: "visible", timeout: 5000 });
      await sleep(1800);

      // Click Take over in Console
      await handoffs.getByRole("button", { name: "Take over in Console" }).click();
      const paneBanner = page.getByRole("region", { name: "Agent handoff context" });
      await paneBanner.waitFor({ state: "visible", timeout: 5000 });
      await feedLatestPtys(page, { "web-prod": WEB_PROD_PTY });
      await sleep(1500);

      // Click Insert command (pre-fills without auto-executing)
      await paneBanner.getByRole("button", { name: "Insert command" }).click();
      await page.evaluate(() => {
        const calls = window.__IPC_CALLS("spawn_pty") || [];
        const last = calls[calls.length - 1];
        if (last) {
          window.__MOCK_PTY_OUTPUT(
            last.sessionId || last.session_id,
            "tail -f /var/log/nginx/error.log",
          );
        }
      });
      await sleep(2000);
    },
  );

  // Video 2: console-overview.mp4
  await recordDesktopVideo(
    browser,
    "console-overview",
    { theme: "dark", activeTunnels: ["tun-pg-prod"] },
    4.0,
    async (page) => {
      await sleep(1100);

      // Open Why this rank? for web-prod
      await page.getByRole("button", { name: "More actions for web-prod" }).click();
      await sleep(400);
      await page.getByRole("menuitem", { name: "Why this rank?" }).click();
      await page.getByRole("dialog", { name: "Why this rank: web-prod" }).waitFor({ state: "visible" });
      await sleep(2000);
      await page.keyboard.press("Escape");
      await sleep(500);

      // Open Incident response workspace via Command Palette -> splits + tab groups
      await page.keyboard.press("Control+k");
      const palette = page.getByRole("dialog", { name: "Command palette" });
      await palette.waitFor({ state: "visible" });
      await sleep(600);
      await palette.getByRole("combobox", { name: "Search commands" }).fill("Incident");
      await sleep(500);
      await palette.getByRole("option", { name: /Open workspace: Incident response/ }).click();
      await sleep(500);
      await feedLatestPtys(page, {
        "web-prod": WEB_PROD_PTY,
        "db-prod": DB_PROD_PTY,
        "api-eu": API_EU_PTY,
      });
      await sleep(1800);

      // Switch to Hosts tab to open Tunnels and Snippets drawers
      await page.locator('[title="Hosts — the host list"]').click();
      await sleep(500);

      await page.getByRole("button", { name: /^Tunnels/ }).click();
      const tunDrawer = page.getByRole("complementary", { name: "Managed tunnels" });
      await tunDrawer.waitFor({ state: "visible" });
      await sleep(900);
      await tunDrawer.getByRole("button", { name: "Start tunnel redis-tunnel" }).click();
      await sleep(1100);
      await page.keyboard.press("Escape");
      await sleep(400);

      await page.locator(".view-header").getByRole("button", { name: "Snippets" }).click();
      await page.getByTestId("snippets-drawer").waitFor({ state: "visible" });
      await sleep(1400);
      await page.keyboard.press("Escape");
      await sleep(300);

      // Jump to Files SFTP view
      await nav(page, "Files");
      await sleep(400);
      const selectTrigger = page.locator(".workspace button").filter({ hasText: /Select a host|Choose a host/i }).first();
      if (await selectTrigger.isVisible().catch(() => false)) {
        await selectTrigger.click();
        await page.getByRole("option", { name: /web-prod/ }).first().click();
      } else {
        const hostItem = page.locator(".workspace").getByText("web-prod").first();
        if (await hostItem.isVisible().catch(() => false)) {
          await hostItem.click();
        }
      }
      await sleep(1600);
    },
  );

  // Video 3: teams-share.mp4
  await recordDesktopVideo(
    browser,
    "teams-share",
    { theme: "dark", teamsEnabled: true },
    4.5,
    async (page) => {
      await nav(page, "Teams");
      await page.getByRole("row", { name: /platform/ }).waitFor({ state: "visible" });
      await sleep(1300);

      await page.getByRole("button", { name: "platform", exact: true }).click();
      await sleep(900);

      await page.getByRole("tab", { name: /Members & devices/ }).click();
      await page.getByRole("button", { name: "Verify and grant…" }).waitFor({ state: "visible" });
      await sleep(1100);

      await page.getByRole("button", { name: "Verify and grant…" }).click();
      const dialog = page.getByRole("dialog", { name: "Grant the platform key to a new device" });
      await dialog.waitFor({ state: "visible" });
      await sleep(800);

      await dialog.getByLabel("Fingerprint sam@example.com sent you").fill(PENDING_FP);
      await sleep(900);
      await dialog.getByLabel("I got this fingerprint from sam@example.com directly, not from this screen.").check();
      await sleep(900);
      await dialog.getByRole("button", { name: "Grant key to sam-macbook" }).click();
      await sleep(1100);

      // Switch to verified Audit log
      await page.getByRole("tab", { name: "Audit log" }).click();
      await page.getByRole("status").filter({ hasText: "Verified on this device" }).waitFor({ state: "visible" });
      await sleep(2200);
    },
  );
}

export async function runDesktopCapture(mode = "all") {
  const vite = startViteServer();
  let browser;
  try {
    console.log(`Starting bayesian-ssh desktop Vite server on ${BASE_URL}...`);
    await waitForServer(BASE_URL);
    console.log("Vite dev server ready.");

    browser = await chromium.launch({ headless: true });

    if (mode === "all" || mode === "screenshots") {
      console.log("Capturing 16 desktop screenshots (1440x900)...");
      await captureScreenshots(browser);
    }
    if (mode === "all" || mode === "videos") {
      console.log("Recording 3 desktop demo videos (1280x720 H.264)...");
      await captureDesktopVideos(browser);
    }
  } catch (err) {
    console.error("Desktop capture failed:", err);
    const logs = vite.getLogs();
    if (logs) console.error("Vite logs:\n", logs.slice(-2000));
    throw err;
  } finally {
    if (browser) await browser.close();
    vite.stop();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const mode = process.argv[2] || "all";
  runDesktopCapture(mode).catch((e) => {
    process.exitCode = 1;
  });
}
