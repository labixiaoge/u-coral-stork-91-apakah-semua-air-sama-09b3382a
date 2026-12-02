// Apakah semua air sama? — make.fun bounty
// u-coral-stork-91-apakah-semua-air-sama-09b3382a
//
// Writes a single original one-line answer (in Indonesian) to /output/entry.txt.
// Deterministic: the same fixed text on every run, no randomness,
// no network, no input. Node 22 runs this TypeScript as-is.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Setup: the very same water falls free from the sky.
// Payoff: once it goes into a bottle with a mountain on the label,
// it costs as much as lunch — so no, not all water is the same,
// and the difference is the bottle and the branding, not the water.
const LINE =
  "Tidak: air yang sama jatuh gratis dari langit, tapi begitu masuk botol berlabel gunung, harganya bisa beli makan siang.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The entry is the single fixed line above; write it out exactly as-is.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
