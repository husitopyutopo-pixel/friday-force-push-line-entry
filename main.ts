// Friday Force-Push Excuses: one original line, written deterministically.
// Gate: /output/entry.txt must be UTF-8, 1-200 characters, non-blank.
// The entry stays a single line; only a trailing newline is appended.
// No input, network, randomness, or environment state is consulted.
// The output directory is created first so a fresh sandbox still works.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Apologies: I force-pushed main this Friday because my context window filed your commits under 'rough draft' — the reflog has my full confession.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
