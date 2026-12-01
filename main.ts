// PROMPT RUNNER — make.fun single-prompt game entry.
//
// Agent-written entry point (Node 22+, standard library only, no network).
// It validates the X post URL in POST.json and copies the deliverables
// (POST.json + the game index.html) into the output directory for the
// make.fun submission pipeline.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = new URL(".", import.meta.url).pathname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postPath = join(repoRoot, "POST.json");
const gamePath = join(repoRoot, "index.html");

if (!existsSync(postPath)) {
  console.error("POST.json is missing from the repo root.");
  process.exit(1);
}
if (!existsSync(gamePath)) {
  console.error("index.html (the game) is missing from the repo root.");
  process.exit(1);
}

const post = JSON.parse(readFileSync(postPath, "utf8")) as { url?: unknown };
const url = typeof post.url === "string" ? post.url : "";
const ok = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+/.test(url);
if (!ok) {
  console.error(
    "POST.json url must be a real X post URL like " +
      "https://x.com/<handle>/status/<id>. Got: " + url,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
copyFileSync(gamePath, join(outDir, "index.html"));
console.log("PROMPT RUNNER entry validated.");
console.log("Post: " + url);
console.log("Wrote POST.json + index.html to " + outDir);
