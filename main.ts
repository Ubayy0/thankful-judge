// Writes one short thank-you text to /output/entry.txt.
// No network, no randomness: the same text, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "You have read a thousand thank-yous today and kept going. " +
  "Put this one down gently — it only wanted to say that someone noticed. " +
  "Thank you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
