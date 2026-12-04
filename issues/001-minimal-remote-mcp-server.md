# 001 — Minimal Remote MCP Server

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 1)

**Milestone:** 1 — A remote MCP server · **Type:** HITL · **Estimate:** 4–6 hrs
**Labels:** `milestone-1`, `foundation`
**App path:** `recruiting-ats/`
**Maps to:** `step-01-hello-world` (course step 01)

## User story

As a hiring-team member, I can add the ATS as a custom connector in Claude and ChatGPT and call a harmless tool, so we know the remote server is reachable before any recruiting data exists.

## What to build

Scaffold the TypeScript Worker that will become the ATS MCP server. Serve `/mcp` over Streamable HTTP with Cloudflare's stateless `createMcpHandler` from `agents/mcp/server` and MCP SDK v2 (`@modelcontextprotocol/server`, the version `agents` lists as a peer dependency — never `@modelcontextprotocol/sdk`). Create the handler once at module level; its factory builds a fresh `McpServer` per request and registers tools there. Keep no request state in module scope.

Register two tools:

- `ping` — no input; returns `{ ok: true, service: "recruiting-ats", time }`.
- `get_server_info` — no input; returns the service name, version, and the capabilities currently enabled.

## Scope

**In:** Worker project, Wrangler config, `/mcp` endpoint, both tools, local test, deploy, connector setup.
**Out:** auth, database, recruiting domain tools, UI.

## Acceptance criteria

- [ ] `recruiting-ats/` contains `package.json`, `tsconfig.json`, Wrangler config, and the server entry point.
- [ ] TypeScript 7 is pinned and used only for type-checking (`noEmit`); Wrangler bundles the code.
- [ ] `compatibility_date` is today's date in UTC; no `nodejs_compat` flag.
- [ ] `npm run typecheck` runs `wrangler types && tsc` and passes.
- [ ] A Vitest test using `@cloudflare/vitest-plugin` sends 20 concurrent `ping` calls and proves each response is independent.
- [ ] `wrangler deploy` succeeds and the public `/mcp` URL answers in the MCP Inspector.
- [ ] The server is added as a custom connector in Claude and as a custom MCP server in ChatGPT; both can call `ping`.
- [ ] `recruiting-ats/NOTES.md` records the live `/mcp` URL and the verification steps.

## Verification

- `npm run typecheck`
- `npm test`
- MCP Inspector: list tools, call `ping` and `get_server_info`
- Claude and ChatGPT: send a prompt that should trigger `ping`

## Deliverables

- `recruiting-ats/` scaffold and server
- `recruiting-ats/NOTES.md`
- `recruiting-ats/claude.png` and `recruiting-ats/chatgpt.png` showing the tool call

## Blocked by

None — can start immediately

## User stories addressed

- PRD Issue 1 — Hello World: Minimal Remote MCP Server
