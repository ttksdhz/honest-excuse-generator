// main.ts — entrypoint for "The Honest Excuse" (make.fun bounty).
// Runs on Node 22+ (TypeScript executed as-is). Deterministic: writes the
// single excuse line produced by generator.js to /output/entry.txt and
// prints it to stdout. No network access, no environment input.
// The line is 212 characters, inside the gate's 1–280 character limit.
import { mkdirSync, writeFileSync } from "node:fs";
import { generateExcuse } from "./generator.js";

const excuse = generateExcuse();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
process.stdout.write(excuse + "\n");
