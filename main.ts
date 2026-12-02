// Boost make.fun's newest posts on X — entry entrypoint.
// Reads POSTS.json from the repo root, validates the 4 quote posts, exits 0.
// No network, no dependencies, standard library only.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf-8");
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

console.log(`OK: ${data.posts.length} posts listed`);
