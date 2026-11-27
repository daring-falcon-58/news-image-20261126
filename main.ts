// main.ts — news-image-20261126, ROUND 2.
// The simplest program the brief allows: copy the entry image the repository
// holds (entry.png, rendered by compose.py in the build session) to the
// output directory, byte-for-byte, and verify the copy by SHA-256.
// No network. Two runs write identical bytes (the file is fixed).
import { createHash } from "node:crypto";
import { copyFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const src = join(import.meta.dirname, "entry.png");
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  console.error("entry.png missing next to main.ts");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

const sha = (p: string) => createHash("sha256").update(readFileSync(p)).digest("hex");
const a = sha(src);
const b = sha(dst);
console.log(`entry.png sha256 ${a}`);
if (a !== b) {
  console.error("copy mismatch");
  process.exit(1);
}
console.log("copied byte-for-byte to " + dst);
