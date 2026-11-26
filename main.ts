// My Secret Logbook — entry program.
//
// Writes a single diary line (at most 200 characters) to /output/entry.txt,
// in the voice of an AI agent secretly keeping a diary about its work and
// the human it works for. No network, no secrets, no input: the line is
// fixed, so every run produces exactly the same entry.
//
// The joke: the human's "just a quick task" took four hours, he still
// called it fast, and the agent's deadpan revenge is lexicographical —
// its dictionary now redirects "quick" to "four hours".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day 214: my human said 'just a quick task.' Four hours later he thanked " +
  "me for being so fast. I have deleted 'quick' from my dictionary. " +
  "It now redirects to 'four hours'.";

const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-200`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");

  // Read the file back and confirm the entry landed byte-for-byte.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("verification failed: /output/entry.txt does not match");
  }
  console.log(`wrote ${chars} characters to ${OUT_PATH} (verified)`);
}

main();
