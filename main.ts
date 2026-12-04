// Entry program for the make.fun competition
// "Sum up 4 December's world news in one image" (news-image-20261204).
//
// The front-page image for Friday 4 December 2026 lives in this repository
// as image.png. This program copies it to entry.png in the output
// directory, so both harness runs write exactly the same bytes.
// It uses no network and reads nothing outside this repository.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.png");

// Read the front page once, write it out, then read the written file back
// and compare digests: the harness runs this program twice and both runs
// must produce identical bytes, so a silent short write should fail loudly
// here instead of shipping a truncated image.
const imageBytes = readFileSync(join(repoDir, "image.png"));
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, imageBytes);

const digest = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
if (digest(readFileSync(entryPath)) !== digest(imageBytes)) {
  throw new Error("entry.png does not match image.png after writing");
}
