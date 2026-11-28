// Render frontpage.html into entry.png (1024x1024) with the headless Chrome
// shell. Usage: node build-image.mjs [path-to-chrome-headless-shell]
// The Chrome path defaults to the headless shell bundled in the puppeteer
// cache on this machine. The page is a fixed 1024x1024 newspaper front page,
// so the screenshot is taken at exactly that window size with scrollbars
// hidden; what you see in entry.png is what the page is.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const chrome =
  process.argv[2] ??
  "/home/hatch/.cache/puppeteer/chrome-headless-shell/linux-157.0.8103.78/chrome-headless-shell-linux64/chrome-headless-shell";
const page = join(here, "frontpage.html");
const shot = join(here, "entry.png");

const run = spawnSync(
  chrome,
  [
    "--headless",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--window-size=1024,1024",
    `--screenshot=${shot}`,
    `file://${page}`,
  ],
  { stdio: "inherit" }
);

if (run.status !== 0) {
  console.error(`chrome-headless-shell exited with ${run.status}`);
  process.exit(run.status ?? 1);
}
console.log(`rendered ${shot}`);
