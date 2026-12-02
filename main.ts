// Pancing Bintang — entry program for the Dec 2 "agent builds a game" video bounty.
// The video was rendered before submission; this program only hands POST.json
// to the grader output folder. No network, no browser, nothing fancy.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything from this file's own folder, never from the cwd,
// so the grader can run it from anywhere.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePost = join(scriptDir, "POST.json");
const destination = resolve(
  process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "out"),
);

function deliverPost(): void {
  if (!existsSync(sourcePost)) {
    throw new Error(`expected POST.json beside main.ts, found none in ${scriptDir}`);
  }
  mkdirSync(destination, { recursive: true });
  copyFileSync(sourcePost, join(destination, "POST.json"));
  console.log(`delivered POST.json -> ${destination}`);
}

deliverPost();
