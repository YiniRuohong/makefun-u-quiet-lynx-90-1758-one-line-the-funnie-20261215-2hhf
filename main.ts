import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { sentence } from "./sentence.ts";

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

if (sentence.length < 1 || sentence.length > 199 || sentence !== sentence.trimEnd()) {
  throw new Error(
    `entry must be 1-199 characters with no trailing whitespace, got ${sentence.length}`,
  );
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${sentence}\n`, "utf8");

console.log(sentence.length);