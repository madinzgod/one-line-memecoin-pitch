import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SnoozeCoin ($SNZ): each snooze burns one token, so the supply drops nine minutes at a time and the world's laziest holders keep getting richer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
