// World News in One Image — 27 November 2026
// Copies the pre-drawn 1024x1024 infographic (entry.png) to the
// make.fun output directory as entry.png. Node standard library only.
import * as fs from "node:fs";
import * as path from "node:path";

const REPO_DIR = path.dirname(new URL(import.meta.url).pathname);
const SOURCE = path.join(REPO_DIR, "entry.png");

// The grader sets MAKEFUN_OUTPUT_DIR; default to a local "out" folder.
// Never remove the output directory itself — only create it if missing
// and write the file inside it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const target = path.join(outDir, "entry.png");

function main(): void {
  if (!fs.existsSync(SOURCE)) {
    throw new Error(`missing source image: ${SOURCE}`);
  }
  fs.mkdirSync(outDir, { recursive: true });
  fs.copyFileSync(SOURCE, target);

  const stat = fs.statSync(target);
  console.log(`wrote ${target} (${stat.size} bytes)`);
}

main();
