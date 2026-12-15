// generator.js — deterministic excuse generator for "The Honest Excuse".
// No randomness, no network, no environment input: the same output every run.
// The line is assembled from fixed parts through a fixed template.

const PARTS = {
  opening: "I missed the design school critique submission because",
  ordeal:
    "I spent three frantic hours coaxing my espresso machine to print a latte art version of my portfolio",
  consequence: "the resulting coffee spill ruined the mockup files",
};

export function generateExcuse() {
  return `${PARTS.opening} ${PARTS.ordeal}, and ${PARTS.consequence}.`;
}

// When run directly, print only the excuse line (plus the trailing newline).
if (import.meta.url === `file://${process.argv[1]}`) {
  process.stdout.write(generateExcuse() + "\n");
}
