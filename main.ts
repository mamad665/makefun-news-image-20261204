// Entry program for the make.fun competition
// "Sum up 4 December's world news in one image" (news-image-20261204).
//
// The front-page image for Friday 4 December 2026 lives in this repository
// as image.png. This program copies it to entry.png in the output
// directory, so both harness runs write exactly the same bytes.
// It uses no network and reads nothing outside this repository.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoDir, "image.png"), join(outputDir, "entry.png"));
