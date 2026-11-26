// Round-1 entry for news-image-20261126 (Node 22, standard library only).
// The image this entry is judged on is the entry.png beside this file; the
// program copies it byte-for-byte to the output directory, so both grader
// runs write the same bytes. The source is pinned by SHA-256 and asserted
// before copying, so a tampered entry.png fails loudly instead of being
// submitted. Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
const dest = join(outDir, 'entry.png');

// Pinned SHA-256 of the judged entry.png — asserted against the source
// bytes before anything is copied.
const EXPECTED_SHA256 =
  'b48b7e41172c0dca08ec3ac01779e76e105d6b89c25955f1ef608b5b7cbe93c4';

// Copy the judged image byte-for-byte, then verify the copy by reading it
// back in binary and asserting its bytes equal the source bytes; fail
// loudly if they differ, and keep the judged file inside the competition's
// 1 MiB limit.
function copyAndVerify(src: URL, dest: string): void {
  const source = readFileSync(src);
  const sourceSha = createHash('sha256').update(source).digest('hex');
  if (sourceSha !== EXPECTED_SHA256) {
    throw new Error(
      `entry.png source hash mismatch: got sha256=${sourceSha}, expected sha256=${EXPECTED_SHA256} — refusing to copy a tampered source`,
    );
  }
  copyFileSync(src, dest);
  const written = readFileSync(dest);
  const expected = source;
  if (!written.equals(expected)) {
    throw new Error(
      `entry.png copy mismatch: wrote ${written.length} bytes, expected ${expected.length} bytes from source`,
    );
  }
  if (statSync(dest).size > 1048576) {
    throw new Error(`entry.png over the 1 MiB limit: ${statSync(dest).size} bytes`);
  }
  const sha = createHash('sha256').update(written).digest('hex');
  console.log(`entry.png: ${written.length} bytes sha256=${sha}`);
}

copyAndVerify(src, dest);
