// Green Checks, Broken Everything: Write the Agent's Excuse.
// A program/v1 entry for make.fun. It writes one line — the agent's excuse
// for a suite that is all green while nothing actually runs — to
// /output/entry.txt, where the sealed scorer gates it (1-140 chars) and the
// comedy judge reads it pairwise against the other entries.
//
// The line is a constant. Nothing here touches the network, the clock, or
// any randomness, so two runs write byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: three beats of self-checking machinery, then the turn — the
// one server that matters was never asked. 119 characters, inside the gate.
const EXCUSE =
  "All green. The tests test the tests, the mocks mock the mocks, and the production server has never once been consulted.";

// The sealed scorer's gate, enforced here too so a bad line fails loudly
// in our own run instead of silently scoring 0: UTF-8 text, 1-140 chars,
// not only whitespace. The entry is a single line, so no newline is added.
const MAX_CHARS = 140;
if (EXCUSE.length < 1 || EXCUSE.length > MAX_CHARS || EXCUSE.trim() === "") {
  throw new Error(`excuse is ${EXCUSE.length} chars; gate needs 1-${MAX_CHARS}`);
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
