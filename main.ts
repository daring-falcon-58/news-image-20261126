// main.ts — news-image-20261126 round 5.
// Copies the pre-rendered entry.png (built by compose.py in this repo)
// byte-for-byte to the make.fun output directory. No network, no randomness.
// The image is pinned by SHA-256: if entry.png ever differs from the
// verified round-5 build, this program refuses to run instead of
// submitting a different image.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const EXPECTED_SHA256 = "a45a2b1af096540bf1d1be2b93997a557ff05e15cd6dba4c0b0a938eefcc0693";
const EXPECTED_BYTES = 216873;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const src = new URL("./entry.png", import.meta.url);
const data = readFileSync(src);
if (data.length !== EXPECTED_BYTES) {
  throw new Error(`entry.png size mismatch: got ${data.length}, expected ${EXPECTED_BYTES}`);
}
if (data[0] !== 0xff || data[1] !== 0xd8 || data[2] !== 0xff) {
  throw new Error("entry.png is not a JPEG (bad magic bytes)");
}
const sha = createHash("sha256").update(data).digest("hex");
if (sha !== EXPECTED_SHA256) {
  throw new Error(`entry.png SHA-256 mismatch: got ${sha}, expected ${EXPECTED_SHA256}`);
}
copyFileSync(src, join(outDir, "entry.png"));
const copied = readFileSync(join(outDir, "entry.png"));
if (!copied.equals(data)) {
  throw new Error("copied entry.png differs from source");
}
console.log(`entry.png: ${data.length} bytes sha256=${sha}`);
