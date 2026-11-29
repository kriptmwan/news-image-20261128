// news-image-20261128 — "THE WORLD", one image of Saturday, 28 November 2026.
// Node 22, standard library only. The entry image ships in this repo as
// entry.png; this program copies it to the grader's output directory.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs it twice with no network; both runs must write the same
// bytes, so the copy is deterministic and the file is never modified here.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const source = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} cap`);
}

// PNG signature + IHDR width/height, so a bad file fails loudly here.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
}

// A whole PNG ends with its IEND chunk: 4-byte length 0, the ASCII tag
// "IEND", then its CRC. A truncated copy fails loudly here instead of
// reaching the gate as a broken file.
const IEND = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44]);
if (!bytes.subarray(bytes.length - 12, bytes.length - 4).equals(IEND)) {
  throw new Error("entry.png has no IEND chunk: the file looks truncated");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const written = statSync(target).size;
if (written !== bytes.length) {
  throw new Error(`copied ${written} bytes, expected ${bytes.length}`);
}
console.log(`wrote ${target} (${width}x${height}, ${written} bytes)`);
