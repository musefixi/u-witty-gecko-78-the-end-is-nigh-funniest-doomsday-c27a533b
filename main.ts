import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The world ends Wednesday, 14 March 2035, when tired mathematicians round pi to 3 and every planet, wheel, and pizza quits being round at once.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line, "utf8");
process.stdout.write(line);
