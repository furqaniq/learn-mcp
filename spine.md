# Development Spine

Project: Stockroom App
Repo: https://github.com/furqaniq/learn-mcp
Owner: furqaniq
Visibility: public
Default branch: stockroom-app (working branch and GitHub default; main mirrors upstream)
Last updated: 2026-12-04
Mode: normal

## Commands

| Purpose | Command |
|---|---|
| Unit/integration tests | `cd stockroom-app && npm test` |
| Lint/format | none configured yet (deferred to issue 017) |
| Typecheck/build | `cd stockroom-app && npm run typecheck` |
| E2E | not applicable — MCP server, no web UI yet |
| Dev server | `cd stockroom-app && npm run dev` → `http://localhost:8787/mcp` |

## Issue progress

| # | Issue file | Title | Status | Tests | Commit | Notes |
|---|---|---|---|---|---|---|
| 001 | `issues/001-minimal-remote-mcp-server.md` | Minimal Remote MCP Server | blocked | 5/5 pass (2026-12-04) | pending | Live at stockroom-app.furqaniq.workers.dev; Claude screenshot present; ChatGPT + screenshot pending |
| 002 | `issues/002-sales-notes-tools-kv.md` | Sales Notes Tools on Workers KV | todo | | | |
| 003 | `issues/003-note-resource-and-prompt.md` | Note Resource and Summarize Prompt | todo | | | |
| 004 | `issues/004-auth-companies-roles.md` | Auth: Companies, Roles, and Sign-In | todo | | | HITL |
| 005 | `issues/005-neon-sales-schema-read-tools.md` | Relational Database Design (3NF) and Read Tools | todo | | | |
| 006 | `issues/006-production-data-tools.md` | Production Data Tools on Neon | todo | | | |
| 007 | `issues/007-multi-tenancy.md` | Multi-Tenancy by Design | todo | | | |
| 008 | `issues/008-semantic-sales-search.md` | Semantic Search Over Sales Policies and Products | todo | | | |
| 009 | `issues/009-fixed-widgets.md` | Generative UI: Fixed Widgets | todo | | | HITL visual check |
| 010 | `issues/010-sales-review-skill.md` | Sales Review Skill and Company Playbook | todo | | | |
| 011 | `issues/011-draft-orders-durable-objects.md` | Per-User State with Durable Objects | todo | | | |
| 012 | `issues/012-bulk-order-import-queues.md` | Bulk Order Import with Queues | todo | | | |
| 013 | `issues/013-sales-report-workflow.md` | Durable Sales Reports with Workflows | todo | | | |
| 014 | `issues/014-tasks-extension.md` | Long-Running Work with the Tasks Extension | todo | | | |
| 015 | `issues/015-events.md` | Events for Orders and Sales Thresholds | todo | | | |
| 016 | `issues/016-security-hardening.md` | Security Hardening | todo | | | HITL security review |
| 017 | `issues/017-testing-evals-observability.md` | Testing, Evals, and Observability | todo | | | |
| 018 | `issues/018-deploy-and-client-testing.md` | Deploy and Test Across Clients | todo | | | HITL client pass |
| 019 | `issues/019-generative-ui-dashboard.md` | Generative UI Dashboard | todo | | | HITL visual check |
| 020 | `issues/020-billing-and-distribution.md` | Billing and Distribution | todo | | | HITL Stripe/directory |
| 021 | `issues/021-capstone-stockroom-inventory.md` | Capstone: Stockroom Inventory | todo | | | HITL stranger test |
| 022 | `issues/022-commercial-proposal.md` | Commercial Proposal | todo | | | HITL business judgment |

## Current

- Current issue: 001
- Next issue: 002
- Started: 2026-12-04

## Decisions & blockers

- 2026-12-04 — Reuse the existing fork `furqaniq/learn-mcp`; work on `stockroom-app` because `main` mirrors the upstream course repo. App code lives in `stockroom-app/`.
- 2026-12-04 — Backlog remapped to Stockroom for the hackathon: steps 1–20 build the sales assistant, step 21 is Stockroom Inventory, issue 22 is the commercial proposal. The old ATS tracker is archived at `docs/archive/recruiting-ats-issue-tracker.md`.
- 2026-12-04 — Renamed the app folder, package, and Worker to `stockroom-app`; the MCP service identity is `stockroom`. The new Worker is deployed at `https://stockroom-app.furqaniq.workers.dev`; the old `recruiting-ats` Worker remains until the connector is switched.
- 2026-12-04 — Issue 001 is HITL only at deploy/connector setup. The subagent implements and tests locally; the parent pauses for the human Cloudflare/Claude/ChatGPT steps.
- 2026-12-04 — Each issue is implemented in its own subagent; the parent verifies, de-slops, commits, pushes, and asks before the next issue.
- 2026-12-04 — De-slop: manual review and cleanup. No lint tooling added yet; issue 017 owns CI/evals/observability, and the anti-slop install is deferred pending a tooling choice.
- 2026-12-04 — Claude's browser connector failed because the stateless handler rejected `Origin: https://claude.ai`. Added a narrow `allowedOriginHostnames` allowlist (`claude.ai`, `chatgpt.com`, `chat.openai.com`) and a CORS preflight regression test.

## Session log

| Date | Issue | Result | Commit | Notes |
|---|---|---|---|---|
| 2026-12-04 | — | done | pending | Remapped the backlog and app to Stockroom; archived the ATS tracker |
| 2026-12-04 | 001 | blocked | pending | Live at stockroom-app.furqaniq.workers.dev; Claude verified; awaiting ChatGPT + screenshots |
