# 003 — Note Resource and Summarize Prompt

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-03-resources-and-prompts/README.md`](../step-03-resources-and-prompts/README.md).

**Milestone:** 1 — A remote MCP server · **Type:** AFK · **Estimate:** 3–4 hrs
**Labels:** `milestone-1`, `foundation`
**App path:** `step-03-resources-and-prompts/`
**Maps to:** `step-03-resources-and-prompts` (course step 03)

## User story

As a sales rep, I can open each account note as a resource and ask for a summary of notes for an account or tag, alongside the existing notes tools.

## What to build

Keep the KV notes tools from issue 002 and expose the same note data through MCP resources and prompts.

### Resource

- URI template `note://{noteId}`.
- `resources/list` returns one entry per note, named with the account and excerpt.
- `resources/read` returns structured JSON: `id`, `account`, `contact`, `body`, `tags`, `created_at`, `updated_at`.
- Reading an unknown note returns a clear MCP error, not an empty document.

### Prompt

- Name: `summarize_notes`.
- Arguments: `account` (optional), `tag` (optional), `since` (optional ISO date).
- The prompt instructs the model to produce a short account brief: key facts, open commitments, risks, and recommended next step, citing note IDs.

## Acceptance criteria

- [ ] `resources/list` and `resources/read` work in the MCP Inspector and in Claude/ChatGPT where supported.
- [ ] The resource returns the same authoritative note data as `get_note`, with no duplicated source of truth.
- [ ] The prompt appears in the client's prompt list and renders with the selected notes included.
- [ ] Unknown `noteId` produces an actionable error for both resource and prompt.
- [ ] Tools continue to work unchanged.

## Verification

- MCP Inspector: list resources, read `note://<id>`, list prompts, render `summarize_notes`
- Claude/ChatGPT: "Summarize the Acme notes from the last month"
- `npm test` — resource serialization and prompt-argument validation

## Deliverables

- Resource and prompt registration in the server factory
- Tests for resource/prompt handlers
- `NOTES.md` entry with example client interactions

## Blocked by

`issues/002-sales-notes-tools-kv.md`

## User stories addressed

- Stockroom step 03 — Resources and Prompts
