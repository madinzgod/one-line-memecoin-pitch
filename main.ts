import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SnoozeCoin ($SNZ): every time anyone hits snooze, one token is burned — the supply drops nine minutes at a time, so sleeping in is literally deflationary.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
