import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, under 200 characters; the judge reads exactly this text.
const ENTRY =
  "Hot buttered toast, sardines straight from the tin, a thread of honey: the salt cuts the oil, the honey forgives the brine, and the hot bread keeps the peace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
