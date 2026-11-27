// main.ts — news-image-20261126, ROUND 2.
// The simplest program the brief allows: copy the entry image the repository
// holds (entry.png, rendered by compose.py in the build session) to the
// output directory, byte-for-byte, and verify the copy by SHA-256.
// No network. Two runs write identical bytes (the file is fixed).
//
// ROUND-2 REVISION (reviser): a pinned SHA-256 guard. Before copying, the
// program hashes entry.png and asserts it equals the pinned hash below —
// the hash of the judged image as submitted. If the source file has been
// altered (corruption, wrong file, tampered asset), the program exits
// non-zero with a loud message instead of copying a different image.
// The judged image itself is unchanged: entry.png is never written here.
import { createHash } from "node:crypto";
import { copyFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Pinned SHA-256 of entry.png as judged/submitted (round 2).
const PINNED_SHA256 = "f4b4866ce2a921305385fd78515b8b227a78457261fe5dd4357528a8739bddad";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const src = join(import.meta.dirname, "entry.png");
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  console.error("entry.png missing next to main.ts");
  process.exit(1);
}

// Pinned-hash guard: verify the source image BEFORE copying it.
const sha = (p: string) => createHash("sha256").update(readFileSync(p)).digest("hex");
const srcHash = sha(src);
console.log(`entry.png sha256 ${srcHash}`);
if (srcHash !== PINNED_SHA256) {
  console.error(
    `FATAL: entry.png sha256 mismatch — expected pinned ${PINNED_SHA256}, got ${srcHash}. ` +
      "Refusing to copy a different image; the judged entry.png must be byte-identical to the pinned hash.",
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

const b = sha(dst);
if (srcHash !== b) {
  console.error("copy mismatch");
  process.exit(1);
}
console.log("pinned hash verified; copied byte-for-byte to " + dst);
