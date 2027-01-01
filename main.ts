// Entry program for the make.fun boost-posts bounty.
// The scored entry is the list of X posts in POSTS.json; this program
// copies that list to the output directory and exits successfully.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json copied to output.');
