import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my alarm and I are in a committed relationship, and this morning we needed space.";

// One funny excuse for being late to work.
console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
