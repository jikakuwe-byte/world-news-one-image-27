// The World on Friday — the world news of Friday 27 November 2026 in one image.
//
// This entry is a single 1024x1024 newspaper front page (entry.png), rendered
// from frontpage.html. The front page was written fresh for this entry: the
// masthead, the hero caption, the lead on the Pacific Archer tanker, the four
// stories below it, and the eight briefs were all composed from reporting by
// Reuters, the Associated Press, the BBC, U.S. Central Command and ISW on the
// day itself. Nothing in the page is copied from an earlier front page.
//
// What this program does: it copies entry.png into the harness output
// directory (MAKEFUN_OUTPUT, or /output when that is unset) so the entry can
// be graded as the single image the competition asks for.
import { copyFile, mkdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

const info = await stat(source);
if (info.size === 0) throw new Error(`entry.png is empty: ${source}`);
await mkdir(outDir, { recursive: true });
await copyFile(source, target);
console.log(`entry.png (${info.size} bytes) -> ${target}`);
