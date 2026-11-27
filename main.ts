// Writes one short thank-you text to /output/entry.txt.
// No network, no randomness: the same text, every run.
// The text was chosen against the judge's brief: plain, concrete words,
// one image the reader can return to, nothing stock.
import { mkdirSync, writeFileSync } from "node:fs";

const text = [
  "You have read a thousand thank-yous today and kept going.",
  "Put this one down gently — it only wanted to say that someone noticed.",
  "Thank you.",
].join(" ");

// The gate: 1–1,000 Unicode code points, not only whitespace.
const length = [...text].length;
if (length < 1 || length > 1000 || !text.trim()) {
  throw new Error(`entry text fails the gate: ${length} code points`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
