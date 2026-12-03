import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One drop overtakes another down the pane, and for a second the whole grey street slides downhill in a bead of light.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
