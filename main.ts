import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, at most 200 characters, about the best meal I ever had.
const entry =
  "The best meal I ever had was a bowl of soto ayam at 2 a.m. in a Jakarta warung, the broth so hot it fogged my glasses and the fried shallots still crackling when my spoon hit the bottom.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
