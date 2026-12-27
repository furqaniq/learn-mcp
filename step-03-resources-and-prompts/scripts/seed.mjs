#!/usr/bin/env node
/**
 * Seed Stockroom's 20 sample sales notes into the step 03 Workers KV namespace.
 *
 * Usage (from step-03-resources-and-prompts/):
 *   npm run seed
 *
 * Auth: uses the Cloudflare CLI (`cf`) credentials already configured on this
 * machine, or a CLOUDFLARE_API_TOKEN set in your shell. The script never reads,
 * asks for or prints a token itself.
 *
 * Idempotency: every note has a fixed ID (N-01 ... N-20) and is written to the
 * deterministic key `note:<id>`, so re-running overwrites the same keys and
 * never creates duplicates.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const NAMESPACE_ID = "0fe48eb4cc1b4201958d929b962e1e52";
const SEED_FILE = resolve(dirname(fileURLToPath(import.meta.url)), "../seed/notes.json");

const notes = JSON.parse(readFileSync(SEED_FILE, "utf8"));
if (!Array.isArray(notes) || notes.length !== 20) {
  throw new Error(`Expected 20 notes in ${SEED_FILE}, found ${Array.isArray(notes) ? notes.length : "no array"}.`);
}

const pairs = notes.map((note) => {
  if (!/^N-\d{2}$/.test(note.id)) {
    throw new Error(`Unexpected note ID "${note.id}"; expected N-01 through N-20.`);
  }
  return {
    key: `note:${note.id}`,
    value: JSON.stringify(note),
  };
});

const cfCommand = process.platform === "win32" ? "cf.cmd" : "cf";
const body = JSON.stringify(pairs);

console.log(`Writing ${pairs.length} notes to KV namespace ${NAMESPACE_ID}...`);
execFileSync(
  cfCommand,
  ["kv", "keys", "bulk-put", "--namespace-id", NAMESPACE_ID, "--body", body],
  { stdio: "inherit" },
);

console.log(`Seeded ${pairs.length} notes (keys note:N-01 ... note:N-20). Re-running replaces the same keys.`);
