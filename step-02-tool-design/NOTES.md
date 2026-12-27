# Step 02 notes: Designing Good Tools

Live server: https://learn-mcp-step-02.furqaniq.workers.dev/mcp
Route: FDE Hackathon
Hours: in class 0 · at home 15 min · total 15 min

## What I built and how to run it

This step replaces the Step 01 demo tools with Stockroom's first sales toolset: `list_notes`, `get_note`, `create_note` and `delete_note`, backed by Cloudflare Workers KV.

- **Tools (`src/server.ts`):**
  - `list_notes` returns compact summaries (`id`, `account`, `contact`, `excerpt`, `tags`, `updated_at`), newest first, with optional `account` and `tag` filters and `limit` from 1 to 50 (default 20).
  - `get_note` returns one full note by ID.
  - `create_note` creates a note with required `account` and `body`, optional `contact` and `tags`, and server-assigned ID and timestamps.
  - `delete_note` permanently deletes one note by ID.
- **Design:** every tool has a focused name, a description that explains when to use it and which sibling tool to use instead, a strict Zod 4 input schema, an output schema, structured content plus a short text summary, and annotations (`readOnlyHint` for reads and `destructiveHint` for delete).
- **Errors:** unknown IDs return `isError: true` with a next step (`Use list_notes to find valid note IDs`). Invalid input is rejected by the schema with a clear validation message instead of crashing.
- **Storage:** the notes are stored through the Workers KV binding `NOTES` (`src/notes.ts`). `src/index.ts` creates the Cloudflare MCP handler once at module scope and passes the shared KV binding to a fresh server per request.
- **Seed:** `seed/notes.json` holds 20 sample notes (`N-01` to `N-20`) across Acme Distributors, Karachi Foods, Gulf Hardware, Lahore Textiles and Medina Pharma.
- **Bad vs. good:** `src/bad-tools.ts` holds an unregistered `manage_notes` example for comparison, explained in `BAD-VS-GOOD.md`.
- **Tool-selection eval:** `evals/tool-selection.json` lists 10 realistic prompts with their expected tools and arguments and a threshold of 8/10.

Run it locally:

```bash
cd step-02-tool-design
npm install
npm run dev        # local Worker at /mcp (cf dev)
npm run typecheck
npm test
```

Seed and deploy:

```bash
cd step-02-tool-design
npm run seed       # writes the 20 notes to Workers KV; safe to run again
npm run deploy     # cf deploy
```

Live endpoint: `https://learn-mcp-step-02.furqaniq.workers.dev/mcp`

## My decisions

- Followed the bootcamp Step 02 prompt and named the KV binding `NOTES` (updating issue 002 to match).
- Stored every note as JSON under the key `note:<id>`, so readers only need to list the `note:` prefix and no request data lives in Worker memory.
- Made `list_notes` return summaries instead of full bodies, keeping results small enough for the model's context, and added `get_note` for the full text.
- Selected the four focused tools instead of one `manage_notes` tool with an `action` field, because each action gets its own schema, description and safety annotations.
- Made seed IDs deterministic (`N-01` through `N-20`) so rerunning `npm run seed` overwrites the same keys and never creates duplicates.
- Added tests for schema constraints, filtering, limits, unknown IDs, seed data and concurrent requests through the live `/mcp` handler.

## KV layout and its temporary status

- **Binding:** `NOTES` (KV namespace `learn-mcp-step-02-notes`).
- **Key format:** `note:<id>`, for example `note:N-12`.
- **Value:** a JSON note with `id`, `account`, `contact`, `body`, `tags`, `created_at` and `updated_at`.
- **How it is read:** `list_notes` lists keys with prefix `note:`, filters and sorts in the tool, and returns only summaries; `get_note` reads one key by ID.
- **Temporary status:** Workers KV is the right store for Step 02's small notes demo because every copy of the Worker can read it and it is quick to set up. It is eventually consistent (a new write may take up to a minute to appear in another region) and cannot query or enforce rules like a relational database. This notes store is temporary: from Step 04 notes will be per-user, and from Step 05 Stockroom's real business data moves to Neon Postgres with row-level security.

## Tool-selection eval

`evals/tool-selection.json` records the 10 prompts and their expected tools. A blind run on 2026-12-27 against the live tool catalog scored **10/10** correct tool choices, above the 8/10 threshold. The Claude and ChatGPT screenshots also confirm `list_notes` was chosen for Acme.

## Practice

Practice: to be completed by me after answering the 15 questions in `README.md` on my own

## Reflection

- What I learned: How tool names, descriptions, strict input schemas, structured output and annotations work together so a model chooses the right notes tool and calls it safely.
- What was hard, and how I got past it: Keeping the server stateless while sharing notes meant moving all data into Workers KV and passing the binding into each request's server; designing clear descriptions and recoverable errors also took more thought than writing the handlers.
- What I will learn next on my own: I will learn how MCP resources and prompts differ from tools so I can expose the right primitive for each job in Step 03.
