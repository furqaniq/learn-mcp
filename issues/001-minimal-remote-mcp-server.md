# 001 — Minimal Remote MCP Server

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-01-hello-world/README.md`](../step-01-hello-world/README.md).

**Milestone:** 1 — A remote MCP server · **Type:** HITL · **Estimate:** 4–6 hrs
**Labels:** `milestone-1`, `foundation`
**App path:** `step-01-hello-world/`
**Maps to:** `step-01-hello-world` (course step 01)

## User story

As a Stockroom forward-deployed engineer, I can add the server as a custom connector in Claude and ChatGPT and call its tools, proving the remote MCP server is reachable before any Stockroom sales data exists.

## What to build

Build Step 01 exactly as [`step-01-hello-world/README.md`](../step-01-hello-world/README.md) specifies. All code lives in `step-01-hello-world/`; leave the bootcamp's `README.md` untouched.

Scaffold with the Cloudflare CLI (`npx cf init`, npm), giving the step its own `package.json`, `package-lock.json`, `tsconfig.json`, `cloudflare.config.ts`, `vite.config.ts`, `vitest.config.ts`, and server entry point. Name the Worker `learn-mcp-step-01` and expose the MCP endpoint at `/mcp`. Use the Cloudflare CLI (`cf`), not Wrangler.

Serve `/mcp` over Streamable HTTP with Cloudflare's stateless `createMcpHandler` from `agents/mcp/server` and MCP SDK v2 (`@modelcontextprotocol/server`, the version `agents` lists as a peer dependency — never `@modelcontextprotocol/sdk`). Create the handler once at module level; its factory builds a fresh `McpServer` per request. Keep no request state in module scope.

Register two tools:

- `greet` — required `name` string; returns a friendly greeting containing the name.
- `get_time` — optional IANA `timezone` string; returns the current time (UTC when omitted), with a clear recoverable error for an unknown time zone.

Use Zod 4 `z.object(...)` schemas, clear descriptions for model tool selection, correct annotations, and structured content alongside a short text summary.

## Scope

**In:** Worker project, typed `cloudflare.config.ts`, `/mcp` endpoint, both tools, unit/concurrency/CORS tests, deploy with `cf deploy`, connector setup, screenshots, `NOTES.md`, `step-01-done` tag.
**Out:** auth, database, sales domain tools, UI.

## Acceptance criteria

- [ ] The fork is synced with the bootcamp repo (`main` matches upstream) and all code for this step is in `step-01-hello-world/`.
- [ ] `step-01-hello-world/` contains `package.json`, `package-lock.json`, `tsconfig.json`, `cloudflare.config.ts`, `vite.config.ts`, `vitest.config.ts`, and the server entry point; the bootcamp's `README.md` is unchanged.
- [ ] Worker name is `learn-mcp-step-01` in `cloudflare.config.ts`; there is no `wrangler.jsonc` and no `wrangler` dependency.
- [ ] TypeScript 7 is pinned and used only for type-checking (`noEmit`); `tsconfig` uses `moduleResolution: "bundler"`, `isolatedModules`, includes `.cloudflare/types`, and lists `node` in `types` with `@types/node` installed.
- [ ] `compatibilityDate` is set in `cloudflare.config.ts` to the creation date in UTC; no `nodejs_compat` flag.
- [ ] `.cloudflare/` is git-ignored and not committed; no secrets are committed.
- [ ] `npm run typecheck` runs `cf workers types && tsc` and passes.
- [ ] A Vitest test using `@cloudflare/vitest-plugin` sends 20 concurrent `tools/call` requests with different names to `greet` and checks each response has its own name.
- [ ] Tests cover `get_time` (UTC default, requested IANA timezone, recoverable invalid-timezone error).
- [ ] A CORS preflight from `https://claude.ai` (and ChatGPT's origin) succeeds, and browser-origin `tools/call` works.
- [ ] `cf deploy` succeeds and the public `/mcp` URL works (`learn-mcp-step-01` Worker).
- [ ] The server is added as a custom connector in Claude and as a custom MCP server in ChatGPT; both can call `greet`.
- [ ] Screenshots `claude.png` and `chatgpt.png` are committed in `step-01-hello-world/`, showing the model calling `greet` in **Claude** and **ChatGPT** (anything private cropped out).
- [ ] `step-01-hello-world/NOTES.md` starts with the live `/mcp` URL, follows the `docs/notes-template.md` layout (`Route:` and `Hours:` filled in), and ends with the three reflection lines in the learner's own words.
- [ ] Tagged `step-01-done` and pushed.
- [ ] Submitted through the form (or the existing response updated) with the fork URL, last step completed, and live server URL.

## Verification

- `cd step-01-hello-world && npm run typecheck && npm test`
- `python3 .claude/skills/work-checker/scripts/check.py stepcheck step-01 --run --live` (from the fork root)
- MCP Inspector: list tools, call `greet` and `get_time`
- Claude and ChatGPT: send a prompt that should trigger `greet`

## Deliverables

- `step-01-hello-world/` scaffold, server, and tests
- `step-01-hello-world/NOTES.md` using the notes-template layout
- `step-01-hello-world/claude.png` and `step-01-hello-world/chatgpt.png` showing `greet`
- Deployed `learn-mcp-step-01` Worker and pushed `step-01-done` tag

## Blocked by

None — can start immediately

## User stories addressed

- Stockroom step 01 — Hello World: A Minimal Remote MCP Server
