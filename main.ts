// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
// The real entry is the list of X post addresses in POSTS.json at the
// repository root: up to four posts, each quoting a different one of
// @makefunai's newest posts. This program's only job is to copy that
// file into the output folder so the grader can read it.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
