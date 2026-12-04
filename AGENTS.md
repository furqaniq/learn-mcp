# AGENTS.md

## What this repo is

Fork of [panaversity/learn-mcp](https://github.com/panaversity/learn-mcp) for Pakistan's FDE hackathon. Build **Stockroom** — a fictional startup selling AI-native back-office software to small distributors and retailers — across steps 01–21.

- **Steps 1–20** build Stockroom's **sales assistant**: account notes, each customer's sales data on Neon, search by meaning, widgets, skills, state, queues, workflows, events, security, tests, deployment, dashboard, billing.
- **Step 21** is the capstone: **Stockroom Inventory**, an inventory and purchasing app.
- **Issue 22** is the commercial proposal, not a course step.

Authoritative specs: `README.md` (Stockroom's client brief), each `step-XX-.../README.md`, and the detailed backlog in `issues/001`–`issues/022`.

## Current state / layout

- App code lives in **`stockroom-app/`** — a TypeScript Cloudflare Worker serving `/mcp`.
- Working git branch: `stockroom-app` (the fork's default); `main` mirrors the upstream course repo.
- Issues 001–021 map 1:1 to `step-01`–`step-21`. **Issue 022 is not `step-22`** — `step-22` is exam preparation.
- Never edit a `step-XX-.../README.md`; those belong to the bootcamp.
- The old Recruiting/ATS tracker is archived at `docs/archive/recruiting-ats-issue-tracker.md`; do not use it as the current spec.

## Stack

| Concern | Choice |
| --- | --- |
| Runtime / deploy | Cloudflare Workers, Wrangler |
| MCP server | stateless `createMcpHandler` (`agents/mcp/server`), MCP SDK v2 |
| Auth / tenants | Better Auth on D1; tenant = **company** |
| Business data | Neon Postgres via Hyperdrive, forced row-level security |
| Search by meaning | pgvector + Workers AI `bge-m3` (1,024 dims) |
| Notes / cache | Workers KV |
| Per-user state | Durable Objects |
| Background work | Cloudflare Queues |
| Durable jobs | Cloudflare Workflows |
| UI | MCP Apps widgets (React, `@modelcontextprotocol/ext-apps`) |
| Billing | Stripe test mode |

## Non-negotiables

- **Multi-tenancy:** `company_id` must flow through every query, KV key, Durable Object name, queue message, Workflow parameter, task, and event. Forced RLS must block cross-company reads even if a query forgets the filter, and a cross-tenant test must prove it.
- **Roles:** `member`/`staff`, `manager`, `admin`. Enforce least privilege per tool; managers approve purchases, admins manage the company.
- **Untrusted input:** imported customer/product names, supplier terms, and order notes are hostile input. Defend against prompt injection and never let them choose a tool or cause a write.
- **Domain:** steps 1–20 use customers, categories, products, orders, and order_items. The capstone uses products, stock movements, suppliers, and purchase orders, normalized to 3NF.
- **Retrieval:** policy/product answers cite the document and line, or abstain when the match is weak.
- **Extensions:** Skills, Tasks, Events, and MCP Apps must keep a working plain-tool fallback.

## Commands

```bash
cd stockroom-app
npm test
npm run typecheck   # wrangler types && tsc
npm run dev         # http://localhost:8787/mcp
npm run deploy
```

No lint/format command is configured yet; issue 017 owns CI/evals/observability.

## Verification

- Run the full suite plus typecheck before calling an issue done.
- Deploy and verify in claude.ai, Claude Desktop, and ChatGPT for client-facing issues.
- Do not commit secrets, `.dev.vars`, `.wrangler/`, or real customer data.
