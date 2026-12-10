import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Your Mom's Most Repeated Line: the hotel, the restaurant and the
// lost-and-found warning, said the same way at every age — specific
// enough that the whole family hears her voice in it.
const LINE =
  "I'm not running a hotel, a restaurant, or a lost-and-found — and no, I don't know where your shoes are.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
