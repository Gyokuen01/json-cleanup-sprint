import { mkdirSync, writeFileSync } from "node:fs";

const solution = `// JSON cleanup: first record per id, ids in ascending numeric order.
import { readFileSync } from "node:fs";

// Input is always one valid JSON array; read it in a single pass.
const records = JSON.parse(readFileSync(0, "utf8"));

// A Map indexes ids in O(1) each, so deduping is O(n) overall.
// Setting only absent ids keeps the FIRST record, fields untouched;
// later duplicates, whatever data they carry, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids as numbers, never as strings, so negatives and
// large safe integers order correctly (-10 before -2 before 3).
// The ternary form also avoids any subtraction overflow concern.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Exactly the resulting array on stdout, nothing else.
// An empty input naturally yields "[]".
process.stdout.write(JSON.stringify(cleaned));
`;

// The harness grades only this file; keep stdout clean.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", solution);
