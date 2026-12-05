import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "entry.txt"),
  "Every night you lift my lid, poke the rice, and whisper 'almost' — seven years now, and it has never once been almost.",
  "utf8",
);
