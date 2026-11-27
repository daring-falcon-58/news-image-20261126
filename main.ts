// Round 4 entry for news-image-20261126 (Node 22, standard library only).
// The entry image is entry.png beside this file; the program verifies it
// against the pinned SHA-256 of the verified round-4 image, then copies it
// to /output/entry.png byte-for-byte.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Pinned hash of the verified round-4 image (entry.png, 218,821 bytes):
// blind pairwise 2-0 vs live round 3, 50 stories, sourcing 39 CONFIRMED /
// 3 OFFICIAL / 8 REPORTED / 0 CLAIMS. Only this exact image may be
// submitted; any other bytes mean the entry was swapped or corrupted.
const EXPECTED_SHA256 = '43ab1feba39be0dcaaa0df98cf55615646334814898e2e4eadeed21bfca565b7';

const src = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(src);

// JPEG magic bytes (FF D8 FF) — the file is a JPEG named entry.png,
// as the competition rules allow ("a PNG or a JPEG, told apart by its
// first bytes; the name stays entry.png either way").
if (bytes.length < 3 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
  throw new Error('entry.png failed the JPEG magic-byte check (expected FF D8 FF)');
}

const sha256 = createHash('sha256').update(bytes).digest('hex');
if (sha256 !== EXPECTED_SHA256) {
  throw new Error(
    `entry.png SHA-256 mismatch: got ${sha256}, expected ${EXPECTED_SHA256} — refusing to submit a different image`,
  );
}

const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(src, dest);
const copied = readFileSync(dest);
if (copied.length !== bytes.length || !copied.equals(bytes)) {
  throw new Error('copied entry.png differs from the verified source');
}
console.log(`entry.png: ${bytes.length} bytes sha256 ${sha256} (pinned hash verified)`);
