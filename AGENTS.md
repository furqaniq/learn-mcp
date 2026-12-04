# AGENTS.md

## What this repo is

Greenfield build of a **Recruiting/ATS remote MCP app** on Cloudflare Workers. There is no application code, package manifest, or test setup yet — only the spec:

- `Recruiting ATS MCP App — Issue Tracker (22 Issues).md` — the authoritative backlog. Issues 1–21 map 1:1 to the steps in [panaversity/learn-mcp](https://github.com/panaversity/learn-mcp); issue 22 is the commercial proposal.

Treat that file as the source of truth for scope. Read the linked course step before implementing an issue.

## Current state / first move

- No `package.json`, `wrangler.toml`/`wrangler.jsonc`, lockfile, CI, or tests exist. Do not assume npm scripts or a dev server are present.
- Not a git repository yet; there is no history to inspect.
- The first implementation task is issue 1: scaffold the Workers MCP server with `createMcpHandler`, add a trivial tool, deploy, verify in Claude Desktop.
- When you add tooling, record the real commands in this file; don't guess them.

## Architecture (target)

| Concern | Choice |
| --- | --- |
| Runtime / deploy | Cloudflare Workers, `wrangler` |
| MCP server | `createMcpHandler` (remote MCP) |
| Auth / tenants | Better Auth on D1; tenant = **agency** |
| Relational data | Neon Postgres via Hyperdrive; pgvector for semantic search |
| Embeddings | Workers AI, `bge-m3` |
| Ephemeral/cache | Workers KV early (issue 2), Durable Objects for per-user drafts |
| Async | Cloudflare Queues (bulk import), Workflows (hiring pipeline) |
| Billing | Stripe test mode |
| UI | MCP Apps widgets returned from tools |

## Non-negotiables

- **Multi-tenancy:** `agency_id` must flow through every tool call, query, and widget data path. Forced RLS must block cross-tenant reads even if a query forgets the filter, and there must be an isolation test proving Agency A cannot see Agency B's data.
- **Roles:** `recruiter`, `hiring_manager`, `admin`. Enforce least privilege per tool (e.g. hiring managers cannot delete candidates).
- **Untrusted input:** resumes and cover letters are hostile input — defend against prompt injection before passing text to the model.
- **Domain:** candidates, jobs, applications, interviews, agencies. Hiring pipeline stages are screen → interview → offer.
- **Citations/abstention:** semantic search answers must cite source resume fields or abstain when there is no good match.

## Build order

Follow issue numbers; dependencies are declared per issue. Milestones:

1. Remote MCP server (1–4)
2. Multi-tenant data & retrieval (5–8)
3. Screens and skills (9–10)
4. State and long work (11–15)
5. Production hardening (16–18)
6. Product (19–22)

Issue 16 (security) is revisited after later issues. Issue 21 is the integration/capstone; issue 22 is a one-page commercial proposal.

## Verification expectations

- Issue 17 requires Workers-runtime tests, a tool-selection eval set, and logging/tracing in CI.
- Issue 18 requires a production deploy exercised in claude.ai, Claude Desktop, and ChatGPT developer mode.
- Prefer a targeted test/typecheck for the area you touched, then the full suite once it exists.
