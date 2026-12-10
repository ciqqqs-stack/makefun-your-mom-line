// Your Mom's Most Repeated Line — the one-sentence house policy.
// She is not a hotel, not a restaurant, and not the lost-and-found
// desk, and tracking down missing shoes is not part of the job either. This
// script simply takes that sentence and files it where the bounty
// checker expects to find it.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY_LINE =
  "I'm not running a hotel, a restaurant, or a lost-and-found — and no, I don't know where your shoes are.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
chmodSync(OUTPUT_PATH, 0o644);
console.log(ENTRY_LINE);
