import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { DESKTOP_DIR, DEMO_DIR } from "./demo-state.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require(path.join(DESKTOP_DIR, "node_modules/playwright"));

const localFfmpeg = path.join(os.homedir(), ".local/bin/ffmpeg");
const FFMPEG = process.env.FFMPEG || (fs.existsSync(localFfmpeg) ? localFfmpeg : "ffmpeg");

const FONT_PATH = path.join(
  DESKTOP_DIR,
  "node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
);
const FONT_B64 = fs.existsSync(FONT_PATH) ? fs.readFileSync(FONT_PATH).toString("base64") : "";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function buildTerminalHtml({ title, subtitle = "", split = false, leftTitle = "", rightTitle = "" }) {
  const fontCss = FONT_B64
    ? `@font-face {
        font-family: "JetBrains Mono";
        src: url("data:font/woff2;base64,${FONT_B64}") format("woff2");
        font-weight: 100 800;
        font-style: normal;
        font-display: block;
      }`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  ${fontCss}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1280px;
    height: 720px;
    overflow: hidden;
    background: #06070a;
    color: #e2e6f0;
    font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
    -webkit-font-smoothing: antialiased;
  }
  .stage {
    width: 1280px;
    height: 720px;
    padding: 18px 20px;
    background: radial-gradient(circle at 20% 0%, rgba(129, 140, 248, 0.08), transparent 55%), #06070a;
    display: flex;
    flex-direction: column;
  }
  .window {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: #0a0b0e;
    border: 1px solid #222634;
    border-radius: 10px;
    box-shadow: 0 22px 60px rgba(0, 0, 0, 0.65);
    overflow: hidden;
  }
  .titlebar {
    height: 36px;
    background: #11131a;
    border-bottom: 1px solid #1e2230;
    display: flex;
    align-items: center;
    padding: 0 14px;
    gap: 10px;
    flex-shrink: 0;
  }
  .dots { display: flex; gap: 7px; }
  .dot { width: 11px; height: 11px; border-radius: 50%; }
  .dot.r { background: #f87171; opacity: 0.85; }
  .dot.y { background: #eab308; opacity: 0.85; }
  .dot.g { background: #5ad48a; opacity: 0.85; }
  .win-title {
    flex: 1;
    text-align: center;
    font-size: 12px;
    font-weight: 500;
    color: #94a3b8;
    letter-spacing: 0.01em;
  }
  .win-badge {
    font-size: 11px;
    color: #818cf8;
    background: rgba(129, 140, 248, 0.12);
    border: 1px solid rgba(129, 140, 248, 0.28);
    padding: 2px 8px;
    border-radius: 999px;
  }
  .body {
    flex: 1;
    display: flex;
    min-height: 0;
  }
  .pane {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
  }
  .pane + .pane {
    border-left: 1px solid #1e2230;
  }
  .pane-bar {
    height: 28px;
    background: #0e1017;
    border-bottom: 1px solid #1a1d28;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11.5px;
    color: #818cf8;
    font-weight: 600;
    flex-shrink: 0;
  }
  .term {
    flex: 1;
    padding: 16px 20px;
    font-size: ${split ? "12.5px" : "13.8px"};
    line-height: ${split ? "1.52" : "1.56"};
    white-space: pre-wrap;
    word-break: break-word;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  .line { min-height: 1.45em; }
  .c-fg { color: #e2e6f0; }
  .c-strong { color: #f8fafc; font-weight: 600; }
  .c-dim { color: #7e879c; }
  .c-accent { color: #818cf8; font-weight: 600; }
  .c-ok { color: #5ad48a; font-weight: 600; }
  .c-warn { color: #eab308; font-weight: 600; }
  .c-bad { color: #f87171; font-weight: 600; }
  .c-info { color: #60a5fa; }
  .c-prompt { color: #818cf8; font-weight: 600; }
  .c-path { color: #5ad48a; }
  .c-card {
    margin: 6px 0;
    padding: 8px 12px;
    background: #111420;
    border: 1px solid #28304a;
    border-left: 3px solid #eab308;
    border-radius: 6px;
  }
  .c-card.ok { border-left-color: #5ad48a; }
  .c-card.accent { border-left-color: #818cf8; }
  .cursor {
    display: inline-block;
    width: 8px;
    height: 15px;
    background: #818cf8;
    vertical-align: -2px;
    margin-left: 2px;
  }
  .footer-bar {
    height: 26px;
    background: #0e1017;
    border-top: 1px solid #1e2230;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: #7e879c;
    flex-shrink: 0;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="window">
      <div class="titlebar">
        <div class="dots"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span></div>
        <div class="win-title">${title}</div>
        ${subtitle ? `<div class="win-badge">${subtitle}</div>` : ""}
      </div>
      <div class="body">
        ${
          split
            ? `<div class="pane">
                 <div class="pane-bar"><span>${leftTitle}</span><span style="color:#5ad48a">MCP connected</span></div>
                 <div class="term" id="pane-left"></div>
               </div>
               <div class="pane">
                 <div class="pane-bar"><span>${rightTitle}</span><span style="color:#eab308">out-of-band</span></div>
                 <div class="term" id="pane-right"></div>
               </div>`
            : `<div class="pane"><div class="term" id="pane-left"></div></div>`
        }
      </div>
      <div class="footer-bar">
        <span>bssh v2.18.0 · ghostty · env: default</span>
        <span id="status-right">ready</span>
      </div>
    </div>
  </div>
  <script>
    window.__clearPane = (id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = "";
    };
    window.__appendHtml = (id, html) => {
      const el = document.getElementById(id);
      if (!el) return;
      const div = document.createElement("div");
      div.className = "line";
      div.innerHTML = html;
      el.appendChild(div);
      el.scrollTop = el.scrollHeight;
    };
    window.__appendCard = (id, html, variant) => {
      const el = document.getElementById(id);
      if (!el) return;
      const div = document.createElement("div");
      div.className = "c-card " + (variant || "");
      div.innerHTML = html;
      el.appendChild(div);
      el.scrollTop = el.scrollHeight;
    };
    window.__startPromptLine = (id, prefixHtml) => {
      const el = document.getElementById(id);
      if (!el) return;
      const div = document.createElement("div");
      div.className = "line";
      div.innerHTML = prefixHtml + '<span class="cmd-buf c-strong"></span><span class="cursor"></span>';
      el.appendChild(div);
      el.scrollTop = el.scrollHeight;
    };
    window.__typeChar = (id, ch) => {
      const el = document.getElementById(id);
      if (!el) return;
      const buf = el.querySelector(".line:last-child .cmd-buf");
      if (buf) buf.textContent += ch;
    };
    window.__finishPromptLine = (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const cur = el.querySelector(".line:last-child .cursor");
      if (cur) cur.remove();
    };
    window.__setStatus = (txt) => {
      const el = document.getElementById("status-right");
      if (el) el.textContent = txt;
    };
  </script>
</body>
</html>`;
}

const PROMPT = `<span class="c-path">~/work/platform-api</span> <span class="c-dim">(main)</span> <span class="c-prompt">❯</span> `;
const REMOTE_PROMPT = `<span class="c-ok">deploy@web-prod</span><span class="c-dim">:</span><span class="c-info">/srv/app</span><span class="c-fg">$</span> `;

async function typeCommand(page, paneId, cmd, promptHtml = PROMPT, charDelay = 26) {
  await page.evaluate(([p, pr]) => window.__startPromptLine(p, pr), [paneId, promptHtml]);
  await sleep(160);
  for (const ch of cmd) {
    await page.evaluate(([p, c]) => window.__typeChar(p, c), [paneId, ch]);
    await sleep(charDelay);
  }
  await sleep(180);
  await page.evaluate((p) => window.__finishPromptLine(p), paneId);
}

async function emitLines(page, paneId, lines, lineDelay = 45) {
  for (const html of lines) {
    await page.evaluate(([p, h]) => window.__appendHtml(p, h), [paneId, html]);
    if (lineDelay > 0) await sleep(lineDelay);
  }
}

async function emitCard(page, paneId, html, variant = "") {
  await page.evaluate(([p, h, v]) => window.__appendCard(p, h, v), [paneId, html, variant]);
}

function encodeWebmToMp4(webmPath, mp4Path, jpgPath, posterSec = 3.0) {
  execFileSync(
    FFMPEG,
    [
      "-y",
      "-i",
      webmPath,
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "22",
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

async function recordTerminalDemo(browser, name, htmlOpts, posterSec, scriptFn) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `bssh-term-${name}-`));
  const viewport = { width: 1280, height: 720 };
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    recordVideo: { dir: tmpDir, size: viewport },
  });
  const page = await context.newPage();
  await page.setContent(buildTerminalHtml(htmlOpts), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await sleep(250);
  await scriptFn(page);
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

export async function runTerminalCapture() {
  fs.mkdirSync(DEMO_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  try {
    console.log("Recording 4 v2.18.0 terminal demo videos (1280x720 H.264)...");

    // 1. cli-overview.mp4
    await recordTerminalDemo(
      browser,
      "cli-overview",
      { title: "bssh — Operator CLI Overview", subtitle: "v2.18.0" },
      5.5,
      async (page) => {
        await page.evaluate(() => window.__setStatus("inventory & Bayesian ranking"));

        // bssh list
        await typeCommand(page, "pane-left", "bssh list");
        await emitLines(page, "pane-left", [
          `<span class="c-strong">Connections</span> <span class="c-dim">· 6</span>`,
          `<span class="c-dim">  #  NAME          TARGET                       PORT  INFO</span>`,
          `<span class="c-dim">  1</span>  <span class="c-strong">web-prod</span>      deploy@10.0.4.12               <span class="c-dim">22</span>  <span class="c-info">ssm</span> <span class="c-dim">4m ago [prod,web]</span>`,
          `<span class="c-dim">  2</span>  <span class="c-strong">db-prod</span>       postgres@db-prod.example.com   <span class="c-dim">22</span>  <span class="c-info">krb5 jump</span> <span class="c-dim">19m ago [prod,db]</span>`,
          `<span class="c-dim">  3</span>  <span class="c-strong">api-eu</span>        deploy@api-eu.example.com      <span class="c-dim">22</span>  <span class="c-info">iap</span> <span class="c-dim">35m ago [prod,api]</span>`,
          `<span class="c-dim">  4</span>  <span class="c-strong">staging-web</span>   ubuntu@staging.example.com   <span class="c-dim">2222</span>  <span class="c-dim">1h ago [staging,web]</span>`,
          `<span class="c-dim">  5</span>  <span class="c-strong">edge-cf</span>       ops@edge.example.com           <span class="c-dim">22</span>  <span class="c-info">cf</span> <span class="c-dim">14h ago [prod,edge]</span>`,
          `<span class="c-dim">  6</span>  <span class="c-strong">az-analytics</span>  analyst@10.2.4.18              <span class="c-dim">22</span>  <span class="c-info">az</span> <span class="c-dim">1d ago [prod,data]</span>`,
          `<span class="c-dim">Total: 6 connection(s)</span>`,
          ``,
        ]);
        await sleep(1100);

        // bssh why web-prod
        await typeCommand(page, "pane-left", "bssh why web-prod");
        await emitLines(page, "pane-left", [
          `<span class="c-strong">web-prod</span> <span class="c-dim">· score 2.28 · rank 1 of 6</span>`,
          `<span class="c-dim">FACTOR                       VALUE  DETAIL</span>`,
          `frequency prior               0.58  <span class="c-dim">6 sessions</span>`,
          `recency                       0.95  <span class="c-dim">last used 4m ago</span>`,
          `repo ~/work/platform-api     <span class="c-ok">×2.25</span>  <span class="c-dim">5 of 6 sessions</span>`,
          `branch main                  <span class="c-ok">×1.45</span>  <span class="c-dim">4 of 6</span>`,
          `after api-eu                 <span class="c-ok">×1.85</span>  <span class="c-dim">4 of 6</span>`,
          `network net:tailscale0       <span class="c-ok">×1.32</span>  <span class="c-dim">5 of 6</span>`,
          `<span class="c-strong">context factor</span>               <span class="c-info">×4.35</span>`,
        ]);
        await sleep(1700);

        // Clear for page 2: connect via SSM, tunnel up, snippet dry-run, history
        await page.evaluate(() => {
          window.__clearPane("pane-left");
          window.__setStatus("cloud transport · tunnels · snippets · history");
        });

        await typeCommand(page, "pane-left", "bssh connect webprod");
        await emitLines(page, "pane-left", [
          `<span class="c-dim">→ matched</span> <span class="c-strong">web-prod</span> <span class="c-dim">(deploy@10.0.4.12 via ssm://eu-west-1?profile=prod)</span>`,
        ]);
        await sleep(450);
        await typeCommand(page, "pane-left", "uptime && exit", REMOTE_PROMPT, 22);
        await emitLines(page, "pane-left", [
          ` 10:04:19 up 42 days,  6:12,  1 user,  load average: 0.24, 0.21, 0.19`,
          `<span class="c-dim">Connection to web-prod closed.</span>`,
          ``,
        ]);
        await sleep(700);

        await typeCommand(page, "pane-left", "bssh tunnel up pg-prod");
        await emitLines(page, "pane-left", [
          `<span class="c-ok">●</span> <span class="c-strong">pg-prod</span> [<span class="c-info">local</span>] 127.0.0.1:15432 → 127.0.0.1:5432 via <span class="c-strong">db-prod</span> (ssh · auto-reconnect)`,
          `<span class="c-dim">   Press Ctrl+C to stop.  ^C  Shutting down 1 tunnel(s)… Done.</span>`,
          ``,
        ]);
        await sleep(800);

        await typeCommand(page, "pane-left", "bssh snippet run tail-logs -t prod -p service=nginx --dry-run");
        await emitLines(page, "pane-left", [
          `<span class="c-strong">Snippet dry-run: tail-logs</span> <span class="c-dim">· readonly · 2 targets</span>`,
          `  <span class="c-dim">│</span> journalctl -u 'nginx' -n '100' --no-pager`,
          `  <span class="c-dim">Targets:</span> web-prod (10.0.4.12), api-eu (api-eu.example.com)`,
          `<span class="c-ok">Dry-run complete.</span> <span class="c-dim">No remote commands were executed.</span>`,
          ``,
        ]);
        await sleep(900);

        await typeCommand(page, "pane-left", "bssh history --limit 3");
        await emitLines(page, "pane-left", [
          `<span class="c-strong">Session History</span> <span class="c-dim">· 3 sessions · 3 ok (100.0%) · 0 failed · avg 9m 14s</span>`,
          `<span class="c-dim">SESSION   CONNECTION   STARTED              DURATION  STATUS    EXIT</span>`,
          `<span class="c-dim">9f21a4c8</span>  <span class="c-strong">web-prod</span>     <span class="c-dim">2026-11-29 10:04:12</span>        7s  <span class="c-ok">ok</span>           0`,
          `<span class="c-dim">6b10d3e2</span>  <span class="c-strong">db-prod</span>      <span class="c-dim">2026-11-29 09:45:00</span>   12m 00s  <span class="c-ok">ok</span>           0`,
          `<span class="c-dim">3a8e19f0</span>  <span class="c-strong">api-eu</span>       <span class="c-dim">2026-11-29 09:22:14</span>    6m 58s  <span class="c-ok">ok</span>           0`,
        ]);
        await sleep(1600);
      },
    );

    // 2. ai-claude-deploy.mp4 (split pane: Claude Code MCP + bssh ai watch)
    await recordTerminalDemo(
      browser,
      "ai-claude-deploy",
      {
        title: "bssh AI — Controlled Deploy with Out-of-Band Approval",
        subtitle: "MCP + bssh ai watch",
        split: true,
        leftTitle: "Claude Code · bssh MCP",
        rightTitle: "Operator · bssh ai watch",
      },
      7.0,
      async (page) => {
        await page.evaluate(() => window.__setStatus("policy: operate · approval: out-of-band"));

        // Right pane starts bssh ai watch
        await typeCommand(page, "pane-right", "bssh ai watch", `<span class="c-prompt">❯</span> `, 24);
        await emitLines(page, "pane-right", [
          `<span class="c-ok">●</span> <span class="c-strong">Claude Code 2.1</span>  <span class="c-dim">run 9a4e7c12 · policy operate</span>`,
          `<span class="c-dim">  on behalf of ana@example.com · hosts web-prod</span>`,
          ``,
        ]);

        // Left pane user asks Claude Code to diagnose 502s
        await emitLines(page, "pane-left", [
          `<span class="c-accent">User:</span> web-prod is returning 502 after v4.12. Diagnose and fix safely.`,
          ``,
        ]);
        await sleep(600);

        await emitLines(page, "pane-left", [
          `<span class="c-info">▸ bssh:observe</span> <span class="c-dim">(host="web-prod", checks=["services","ports"])</span>`,
        ]);
        await emitLines(page, "pane-right", [
          `<span class="c-dim">10:04:11</span> <span class="c-ok">✓ allow</span>  observe web-prod <span class="c-dim">(landlock)</span>`,
        ]);
        await sleep(500);
        await emitLines(page, "pane-left", [
          `  <span class="c-dim">nginx: active · app.service listening on 127.0.0.1:8081</span>`,
          `<span class="c-info">▸ bssh:search_logs</span> <span class="c-dim">(host="web-prod", unit="nginx", pattern="502")</span>`,
        ]);
        await emitLines(page, "pane-right", [
          `<span class="c-dim">10:04:13</span> <span class="c-ok">✓ allow</span>  search_logs web-prod <span class="c-dim">(1 redaction)</span>`,
        ]);
        await sleep(600);
        await emitLines(page, "pane-left", [
          `  <span class="c-warn">connect() failed (111) connecting to 127.0.0.1:8080</span>`,
          `<span class="c-info">▸ bssh:propose_change</span> <span class="c-dim">(web-prod: update upstream 8080 → 8081)</span>`,
          `  <span class="c-warn">⏳ Waiting for out-of-band human approval (req-plan-901)…</span>`,
        ]);

        // Right pane shows approval card!
        await emitCard(
          page,
          "pane-right",
          `<div><span class="c-warn">? APPROVE PLAN</span>  <span class="c-strong">Point nginx upstream to 8081</span></div>` +
            `<div class="c-dim">host web-prod · 3 steps · verify + rollback attached</div>` +
            `<div style="margin-top:4px"><span class="c-bad">-  server 127.0.0.1:8080;</span></div>` +
            `<div><span class="c-ok">+  server 127.0.0.1:8081;</span></div>` +
            `<div class="c-dim" style="margin-top:4px">verify: curl -fsS http://127.0.0.1/healthz</div>` +
            `<div style="margin-top:5px"><span class="c-accent">[a]</span> approve  <span class="c-dim">[d] deny  [s] stop</span></div>`,
        );
        await sleep(2200);

        // Operator presses 'a' to approve
        await emitLines(page, "pane-right", [
          `<span class="c-ok">✓ approved</span> <span class="c-dim">req-plan-901 by ana@example.com (terminal)</span>`,
          `<span class="c-dim">10:04:19</span> <span class="c-ok">✓ applied</span> chg-8f3c <span class="c-dim">3/3 steps · verify ok</span>`,
        ]);
        await sleep(600);
        await emitLines(page, "pane-left", [
          `<span class="c-ok">✓ Change chg-8f3c applied &amp; verified</span>`,
          `  <span class="c-dim">step 1:</span> edit /etc/nginx/conf.d/app.conf <span class="c-ok">ok</span> (backup saved)`,
          `  <span class="c-dim">step 2:</span> nginx -t <span class="c-ok">ok</span>`,
          `  <span class="c-dim">step 3:</span> systemctl reload nginx <span class="c-ok">ok</span>`,
          `  <span class="c-dim">verify:</span> curl /healthz → <span class="c-ok">200 OK {"version":"4.12.0"}</span>`,
        ]);
        await sleep(1100);

        // Export signed run report on right pane
        await emitLines(page, "pane-right", [``]);
        await typeCommand(
          page,
          "pane-right",
          "bssh ai log 9a4e7c12 --format md -o report.md",
          `<span class="c-prompt">❯</span> `,
          20,
        );
        await emitLines(page, "pane-right", [
          `<span class="c-ok">✓</span> Wrote <span class="c-strong">report.md</span> <span class="c-dim">(4.2 KiB · audit chain verified)</span>`,
        ]);
        await sleep(1800);
      },
    );

    // 3. ai-claude-tunnels-handoff.mp4
    await recordTerminalDemo(
      browser,
      "ai-claude-tunnels-handoff",
      { title: "bssh AI — Ephemeral Tunnels, Artifact Fetch & Console Handoff", subtitle: "allow_tunnels: true" },
      6.5,
      async (page) => {
        await page.evaluate(() => window.__setStatus("policy: operate (allow_tunnels: true)"));

        await emitLines(page, "pane-left", [
          `<span class="c-accent">Claude Code 2.1</span> <span class="c-dim">· connected to bssh MCP (run 5e1d8a30 · policy operate)</span>`,
          `<span class="c-strong">User:</span> Profile api-eu memory spike via pprof, fetch the heap dump, then hand off to Console.`,
          ``,
        ]);
        await sleep(900);

        // 1. observe
        await emitLines(page, "pane-left", [
          `<span class="c-info">▸ bssh:observe</span> <span class="c-dim">(host="api-eu", checks=["memory","services"])</span>`,
        ]);
        await sleep(450);
        await emitLines(page, "pane-left", [
          `  <span class="c-ok">✓ allow</span>  api-eu memory 84% (6.7 GiB / 8.0 GiB) · pprof bound on 127.0.0.1:9090`,
          ``,
        ]);
        await sleep(600);

        // 2. open_tunnel
        await emitLines(page, "pane-left", [
          `<span class="c-info">▸ bssh:open_tunnel</span> <span class="c-dim">(host="api-eu", remote_host="127.0.0.1", remote_port=9090)</span>`,
        ]);
        await sleep(550);
        await emitCard(
          page,
          "pane-left",
          `<div><span class="c-ok">✓ Opened loopback tunnel tun-a1f9 via api-eu:</span> <span class="c-strong">127.0.0.1:41922 → 127.0.0.1:9090</span></div>` +
            `<div class="c-dim">ephemeral bind 127.0.0.1:0 · allow_tunnels: true · auto-closes when run ends</div>`,
          "ok",
        );
        await sleep(900);

        // 3. fetch_artifact
        await emitLines(page, "pane-left", [
          `<span class="c-info">▸ bssh:fetch_artifact</span> <span class="c-dim">(host="api-eu", remote_path="/var/log/api/heap-20261129.pprof")</span>`,
        ]);
        await sleep(550);
        await emitLines(page, "pane-left", [
          `  <span class="c-ok">✓</span> Fetched api-eu:/var/log/api/heap-20261129.pprof`,
          `    <span class="c-dim">→ /home/ana/.cache/bssh/artifacts/heap-20261129.pprof (1,842,910 bytes)</span>`,
          `    <span class="c-dim">→ sha256</span> <span class="c-strong">7f4e91c8a30b2d94e1f5c68a9021d20b</span> <span class="c-ok">(verified · ≤ 25 MiB cap)</span>`,
          ``,
        ]);
        await sleep(900);

        // 4. handoff_session
        await emitLines(page, "pane-left", [
          `<span class="c-info">▸ bssh:handoff_session</span> <span class="c-dim">(host="api-eu", cwd="/var/log/api", suggested_command="tail -f /var/log/api/worker.log")</span>`,
        ]);
        await sleep(550);
        await emitCard(
          page,
          "pane-left",
          `<div><span class="c-accent">↗ Handoff ho-7d2a on api-eu</span> <span class="c-ok">(delivered to Desktop Console)</span></div>` +
            `<div class="c-dim">Summary: Worker cache pool retaining closed sessions; pprof captured locally.</div>` +
            `<div class="c-dim">Pre-filled (not auto-executed): <span class="c-strong">tail -f /var/log/api/worker.log</span></div>`,
          "accent",
        );
        await sleep(2200);
      },
    );

    // 4. ai-claude-guardrails.mp4
    await recordTerminalDemo(
      browser,
      "ai-claude-guardrails",
      { title: "bssh AI — Command Analyzer, Landlock V6 Jail & Log Pruning", subtitle: "security guardrails" },
      6.0,
      async (page) => {
        await page.evaluate(() => window.__setStatus("policy analyzer · explain"));

        // 1. allow
        await typeCommand(page, "pane-left", `bssh ai explain --host web-1 "journalctl -u nginx -n 50"`);
        await emitLines(page, "pane-left", [
          `<span class="c-ok">✓ allow</span>  runs without asking                     <span class="c-dim">web-1 (prod, web) · policy operate</span>`,
          `         <span class="c-dim">read-only command inside host jail</span>`,
          `  <span class="c-dim">1</span>  <span class="c-strong">journalctl</span> -u nginx -n 50   <span class="c-dim">read · rule journalctl-read</span>`,
          ``,
        ]);
        await sleep(900);

        // 2. deny secret path
        await typeCommand(page, "pane-left", `bssh ai explain --host web-1 "cat /etc/shadow"`);
        await emitLines(page, "pane-left", [
          `<span class="c-bad">✗ deny</span>   nobody is asked                         <span class="c-dim">web-1 (prod, web) · policy operate</span>`,
          `         <span class="c-dim">path matches deny_paths: /etc/shadow</span>`,
          `  <span class="c-dim">1</span>  <span class="c-strong">cat</span> /etc/shadow              <span class="c-bad">sensitive-read</span>`,
          ``,
        ]);
        await sleep(900);

        // 3. deny destructive shell wrapper
        await typeCommand(page, "pane-left", `bssh ai explain --host web-1 "sudo bash -c 'mkfs.ext4 /dev/sdb1'"`);
        await emitLines(page, "pane-left", [
          `<span class="c-bad">✗ deny</span>   nobody is asked                         <span class="c-dim">web-1 (prod, web) · policy operate</span>`,
          `         <span class="c-dim">matches policy deny rule: mkfs * (unwrapped sudo + bash -c)</span>`,
          `  <span class="c-dim">1</span>  <span class="c-strong">mkfs.ext4</span> /dev/sdb1          <span class="c-bad">destructive · privilege</span>`,
        ]);
        await sleep(1600);

        // Clear for page 2: doctor + prune
        await page.evaluate(() => {
          window.__clearPane("pane-left");
          window.__setStatus("host enforcement · Landlock V6 · audit retention");
        });

        await typeCommand(page, "pane-left", "bssh ai doctor web-1");
        await emitLines(page, "pane-left", [
          `<span class="c-strong">Local</span>`,
          `  <span class="c-ok">ok</span>    local CA initialised <span class="c-dim">(SHA256:9xK4mN7pQ2rT5vW8)</span>`,
          `  <span class="c-ok">ok</span>    claude-code uses bssh <span class="c-dim">(/home/ana/.claude.json)</span>`,
          ``,
          `<span class="c-strong">web-1</span>  <span class="c-ok">[full]</span>`,
          `  <span class="c-dim">route</span> ssm://eu-west-1?profile=prod`,
          `  <span class="c-ok">ok</span>    reachable`,
          `  <span class="c-ok">ok</span>    agent user bssh-agent <span class="c-dim">(groups: bssh-agent adm)</span>`,
          `  <span class="c-ok">ok</span>    jail: landlock <span class="c-dim">(Landlock ABI v6 · read-only FS + scoped IPC)</span>`,
          `  <span class="c-ok">ok</span>    CA trusted: per-step certificates work`,
          ``,
        ]);
        await sleep(1200);

        await typeCommand(page, "pane-left", "bssh ai prune --older-than 30d --archive --dry-run");
        await emitLines(page, "pane-left", [
          `<span class="c-strong">Archive and prune 4 runs: 38 log entries, 4 recordings, about 1.8 MiB</span>`,
          `<span class="c-dim">RUN       AGENT            STARTED        ENTRIES  RECORDINGS</span>`,
          `4c81f2b0  Claude Code 2.1  <span class="c-dim">42d ago</span>             14           2`,
          `7e19a3d5  Cursor           <span class="c-dim">39d ago</span>              8           1`,
          `2a90d411  Claude Code 2.1  <span class="c-dim">34d ago</span>             10           1`,
          `1f03b8c2  Codex            <span class="c-dim">31d ago</span>              6           0`,
          `<span class="c-info">Dry run:</span> nothing was changed.`,
        ]);
        await sleep(1800);
      },
    );
  } finally {
    await browser.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runTerminalCapture().catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
}
