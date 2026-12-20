# 002 — Sales Notes Tools on Workers KV

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-02-tool-design/README.md`](../step-02-tool-design/README.md).

**Milestone:** 1 — A remote MCP server · **Type:** AFK · **Estimate:** 4–5 hrs
**Labels:** `milestone-1`, `foundation`
**App path:** `step-02-tool-design/`
**Maps to:** `step-02-tool-design` (course step 02)

## User story

As a sales rep, I can ask Claude or ChatGPT to list, read, create, or delete my account notes, and the model reliably picks the right notes tool from natural language.

## What to build

Replace the hello-world tools with Stockroom's first sales toolset, backed by Workers KV. This is the course's notes example, framed as account notes for sales reps.

### Tools

- `list_notes` — optional `tag`, `account`, and `limit`; returns note summaries (`id`, `account`, `contact`, `excerpt`, `tags`, `updated_at`).
- `get_note` — `{ id }`; returns the full note.
- `create_note` — `{ account, contact?, body, tags? }`; returns the created note.
- `delete_note` — `{ id }`; deletes and returns `{ deleted: true }`.
- Each tool needs a description precise enough for the model to choose it, and a Zod 4 input schema.

### Storage

- KV binding `NOTES` (the binding name in [`step-02-tool-design/README.md`](../step-02-tool-design/README.md)).
- Keys: `note:<id>`.
- Seed 20 notes across at least five accounts with `npm run seed`; keep the seed idempotent.
- Return structured, recoverable tool errors for unknown IDs and invalid input instead of throwing.

## Scope

**In:** notes CRUD, KV storage, seed data, tool-selection evaluation.
**Out:** auth, Neon, sales analytics, widgets.

## Acceptance criteria

- [ ] All four tools have descriptions and schemas clear enough for the model to choose between them.
- [ ] A 10-prompt tool-selection eval scores at least 8/10 correct tool choices.
- [ ] `get_note` and `delete_note` return an actionable error for an unknown ID.
- [ ] `list_notes` filters by tag and account and respects `limit`.
- [ ] `npm run seed` is idempotent and documented in `NOTES.md`.
- [ ] No request data is stored in module scope.

## Verification

- `npm test` — schema, filter, and unknown-ID tests
- Manual prompts in Claude and ChatGPT: "Show my notes for Acme", "What did we write about the Q3 renewal?", "Delete note N-12"
- Record the eval prompts and results in `step-02-tool-design/evals/tool-selection.json`

## Deliverables

- Updated server with the notes tools
- Seed script and sample data
- `step-02-tool-design/evals/tool-selection.json`
- `NOTES.md` entry covering the KV layout and its temporary status

## Blocked by

`issues/001-minimal-remote-mcp-server.md`

## User stories addressed

- Stockroom step 02 — Designing Good Tools
