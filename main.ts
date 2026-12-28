// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// The real entry is the list of X post addresses in POSTS.json at the
// repository root: up to four posts, each quoting a different one of
// @makefunai's newest posts. This program's only job is to copy that
// file into the output folder so the grader can read it.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the entry list before handing it over: at most four posts,
// each an X status address, no duplicates. A malformed list would be
// rejected at grading anyway, so fail loudly here instead.
const source = join(botDir, 'POSTS.json');
const entry = JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown };
const posts = entry.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error('POSTS.json must list between one and four posts');
}
const statusPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== 'string' || !statusPattern.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error('POSTS.json lists a post twice');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`copied ${posts.length} entry post address(es) to ${outputDir}`);
