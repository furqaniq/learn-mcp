# 001 — Minimal Remote MCP Server

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-01-hello-world/README.md`](../step-01-hello-world/README.md).

**Milestone:** 1 — A remote MCP server · **Type:** HITL · **Estimate:** 4–6 hrs
**Labels:** `milestone-1`, `foundation`
**App path:** `stockroom-app/`
**Maps to:** `step-01-hello-world` (course step 01)

## User story

As a Stockroom forward-deployed engineer, I can add the server as a custom connector in Claude and ChatGPT and call a harmless tool, proving the remote MCP server is reachable before any Stockroom sales data exists.

## What to build

Scaffold the TypeScript Worker that will become Stockroom's sales assistant. Serve `/mcp` over Streamable HTTP with Cloudflare's stateless `createMcpHandler` from `agents/mcp/server` and MCP SDK v2 (`@modelcontextprotocol/server`, the version `agents` lists as a peer dependency — never `@modelcontextprotocol/sdk`). Create the handler once at module level; its factory builds a fresh `McpServer` per request. Keep no request state in module scope.

Register two tools:

- `ping` — no input; returns `{ ok: true, service: "stockroom", time }`.
- `get_server_info` — no input; returns the service name, version, and enabled capabilities.

## Scope

**In:** Worker project, Wrangler config, `/mcp` endpoint, both tools, local test, deploy, connector setup.
**Out:** auth, database, sales domain tools, UI.

## Acceptance criteria

- [ ] `stockroom-app/` contains `package.json`, `tsconfig.json`, Wrangler config, and the server entry point.
- [ ] TypeScript 7 is pinned and used only for type-checking (`noEmit`); Wrangler bundles the code.
- [ ] `compatibility_date` is today's date in UTC; no `nodejs_compat` flag.
- [ ] `npm run typecheck` runs `wrangler types && tsc` and passes.
- [ ] A Vitest test using `@cloudflare/vitest-plugin` sends 20 concurrent `ping` calls and proves each response is independent.
- [ ] A CORS preflight from `https://claude.ai` succeeds (the handler allows the Claude and ChatGPT browser origins).
- [ ] `wrangler deploy` succeeds and the public `/mcp` URL answers in the MCP Inspector.
- [ ] The server is added as a custom connector in Claude and as a custom MCP server in ChatGPT; both can call `ping`.
- [ ] `stockroom-app/NOTES.md` records the live `/mcp` URL and verification steps.

## Verification

- `cd stockroom-app && npm run typecheck && npm test`
- MCP Inspector: list tools, call `ping` and `get_server_info`
- Claude and ChatGPT: send a prompt that should trigger `ping`

## Deliverables

- `stockroom-app/` scaffold and server
- `stockroom-app/NOTES.md`
- `stockroom-app/claude.png` and `stockroom-app/chatgpt.png` showing the tool call

## Blocked by

None — can start immediately

## User stories addressed

- Stockroom step 01 — Hello World: A Minimal Remote MCP Server
