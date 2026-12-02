// Adulthood, Reviewed in One Sentence — a store review of being an adult:
// rent charged, a mop for a birthday gift, and a helpline that is
// just the buyer googling the same bill twice.
// The program writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Adulthood charged me rent, sold me a mop for my birthday, and its helpline is just me googling the same bill twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
