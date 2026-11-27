// main.ts — entry validator for the makefun-x-reposts-02 bounty.
// Reads POSTS.json next to this program, validates every entry, and
// copies the file unchanged into the output directory.
// Node 22, standard library only, no network, no dependencies.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the directory that holds this program (and POSTS.json).
const here = dirname(fileURLToPath(import.meta.url));

// Where the validated file must be copied to.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

// A valid entry: an X post URL from @Surtt_xy, where the status id is
// digits only — anything else (another account, a non-numeric id, a
// different host) is rejected before anything is written out.
const POST_RE = /^https:\/\/x\.com\/Surtt_xy\/status\/[0-9]+$/;

// Read the input file from the program's own directory.
const inputPath = join(here, "POSTS.json");
const raw = readFileSync(inputPath, "utf8");

// Parse it: it must be a JSON object with a "posts" array.
let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  console.error("POSTS.json is not valid JSON");
  process.exit(1);
}
if (typeof data !== "object" || data === null || Array.isArray(data)) {
  console.error('POSTS.json must be a JSON object with a "posts" key');
  process.exit(1);
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  console.error('"posts" must be an array of post URLs');
  process.exit(1);
}

// Validate every address before writing anything out.
for (const post of posts) {
  if (typeof post !== "string" || !POST_RE.test(post)) {
    console.error(`Invalid post URL: ${String(post)}`);
    process.exit(1);
  }
}

// All valid: make the output directory and copy the file unchanged.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);

// Report what was registered.
console.log(`Registered ${posts.length} posts:`);
for (const post of posts) {
  console.log(`- ${post}`);
}
