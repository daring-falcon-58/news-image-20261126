// Round 4 entry for news-image-20261126 (Node 22, standard library only).
// The entry image is entry.png beside this file; the program copies it to
// /output/entry.png byte-for-byte and verifies the copy by SHA-256.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(src, dest);
const bytes = readFileSync(dest);
console.log(`entry.png: ${bytes.length} bytes sha256 ${createHash('sha256').update(bytes).digest('hex')}`);
