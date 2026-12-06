// Your Cat's Name and Why It's Called That: One Line — make.fun entry.
// Writes one line: our cat's name, and the real reason behind it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "Router, because he claimed the Wi-Fi router as his bed on day one, and every time he stretches, the whole house goes offline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

// Verify the written entry round-trips exactly and still passes the gate:
// one line, UTF-8 text, 1 to 280 characters, not only whitespace.
const back = readFileSync("/output/entry.txt", "utf8");
const line = back.replace(/\n$/, "");
if (line !== entry) throw new Error("round-trip mismatch: entry.txt differs from the entry");
if (line.length < 1 || line.length > 280) throw new Error(`entry is ${line.length} characters, outside the 1-280 gate`);
if (line.includes("\n") || line.trim().length === 0) throw new Error("entry must be a single non-blank line");
console.log(`Wrote and verified ${entry.length} characters to /output/entry.txt`);
