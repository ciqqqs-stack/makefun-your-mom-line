import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Your Mom's Most Repeated Line: every mother has run this exact
// establishment before — hotel, restaurant, lost-and-found, all in
// one sentence, delivered with the patience of someone who has said
// it a thousand times and will say it a thousand more. A line that
// needs no explanation — any household recognises it instantly.
const LINE =
  "I'm not running a hotel, a restaurant, or a lost-and-found — and no, I don't know where your shoes are.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
