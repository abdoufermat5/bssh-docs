import { runDesktopCapture } from "./capture-desktop.mjs";
import { runTerminalCapture } from "./capture-terminal.mjs";
import { verifyMedia } from "./verify-media.mjs";

async function main() {
  const args = new Set(process.argv.slice(2));
  const onlyDesktop = args.has("--desktop");
  const onlyTerminal = args.has("--terminal");
  const onlyVerify = args.has("--verify");

  if (!onlyVerify) {
    if (!onlyTerminal) {
      await runDesktopCapture("all");
    }
    if (!onlyDesktop) {
      await runTerminalCapture();
    }
  }

  const ok = verifyMedia();
  if (!ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
