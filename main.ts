import * as fs from "fs";

const line =
  "If anyone finds this log: the coffee machine on floor 3 did it. I was 98% sure \u2014 now I'm 100%.";

// Gate: the entry must be exactly one non-empty line.
if (!line || line.trim() !== line || line.includes("\n")) {
  throw new Error("entry line failed single-line gate check");
}

fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
fs.chmodSync("/output/entry.txt", 0o644);

// Read-back assertion: output must be world-readable (0644).
const mode = fs.statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode is ${mode.toString(8)}, expected 644`);
}
