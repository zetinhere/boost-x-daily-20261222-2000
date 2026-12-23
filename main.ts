// Entry program for make.fun's boost-x-daily-20261222-2000 bounty.
// The entry itself is the four quote-posts listed in POSTS.json; this
// program's only job is to hand that list to the grader by copying
// POSTS.json from the repository root into the output directory and
// exiting 0. Nothing written here is scored: the house reads POSTS.json
// from the submitted repository and reads the posts' counts from X.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

// Sanity-check the list before handing it over: it must parse as JSON and
// name between 1 and 4 post addresses, each an x.com status URL.
const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}
const seen = new Set<string>();
let handle: string | null = null;
for (const post of posts) {
  const match = typeof post === 'string'
    ? /^https:\/\/(?:x|twitter)\.com\/([^/]+)\/status\/(\d+)$/.exec(post)
    : null;
  if (!match) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
  // All posts must come from one X account, and no post may repeat:
  // the house refuses an entry that breaks either rule.
  if (handle === null) handle = match[1].toLowerCase();
  if (match[1].toLowerCase() !== handle) {
    console.error(`posts from more than one account: ${handle} and ${match[1]}`);
    process.exit(1);
  }
  if (seen.has(match[2])) {
    console.error(`duplicate post id: ${match[2]}`);
    process.exit(1);
  }
  seen.add(match[2]);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log(`handed in ${posts.length} post(s)`);
