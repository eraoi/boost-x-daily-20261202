// Boost make.fun's newest posts on X — entry entrypoint.
// Reads POSTS.json from the repo root, validates the 4 quote posts, copies it
// to the output dir (MAKEFUN_OUTPUT_DIR, default ./out), and exits 0.
// No network, no dependencies, standard library only.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? new URL(".", import.meta.url).pathname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const postsPath = join(botDir, "POSTS.json");

const raw = readFileSync(postsPath, "utf-8");
const data = JSON.parse(raw) as { posts: string[] };

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error("POSTS.json must list 1 to 4 posts");
  process.exit(1);
}

for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/Julesisbest\/status\/\d+$/.test(url)) {
    console.error(`Unexpected post URL: ${url}`);
    process.exit(1);
  }
  console.log(url);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postsPath, join(outDir, "POSTS.json"));
console.log(`OK: ${data.posts.length} posts listed`);
