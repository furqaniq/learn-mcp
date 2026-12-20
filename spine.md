# Development Spine

Project: Stockroom App (Build and Sell MCP Apps: The CCDV-F Bootcamp Part I)
Repo: https://github.com/furqaniq/learn-mcp
Owner: furqaniq
Visibility: public
Default branch: stockroom-app (fork default; `main` synced with upstream `e518e39`)
Last updated: 2026-12-20
Mode: strict bootcamp submission format (`SUBMITTING.md`)

## Commands

| Purpose | Command |
|---|---|
| Unit/integration tests | `cd step-01-hello-world && npm test` |
| Typecheck | `cd step-01-hello-world && npm run typecheck` |
| Dev server | `cd step-01-hello-world && npm run dev` |
| Deploy | `cd step-01-hello-world && npm run deploy` |
| Work checker | `python3 .claude/skills/work-checker/scripts/check.py stepcheck step-01 --run --live --save step-01-hello-world/step-check.md` |
| Git sync | `git fetch upstream && git merge upstream/main`, and `git push origin upstream/main:main` |

## Issue progress

| # | Issue file | Step folder | Status | Tests | Live URL | Notes |
|---|---|---|---|---|---|---|
| 00 | `step-00-readiness-check/README.md` | `step-00-readiness-check/` | done | n/a | n/a | Tool versions, 7-check answers, hours (15 min) and reflection recorded; `step-00-done` tagged |
| 001 | `issues/001-minimal-remote-mcp-server.md` | `step-01-hello-world/` | done | 8/8 pass (2026-12-20) | `https://learn-mcp-step-01.furqaniq.workers.dev/mcp` | Worker `learn-mcp-step-01` deployed with `cf`; typecheck clean; `claude.png` and `chatgpt.png` committed; NOTES complete; `step-01-done` tagged |
| 002 | `issues/002-sales-notes-tools-kv.md` | `step-02-tool-design/` | HITL pending | 22/22 pass (2026-12-20) | `https://learn-mcp-step-02.furqaniq.workers.dev/mcp` | Four notes tools on KV `NOTES`; 20-note seed idempotent; typecheck/build pass; client screenshots, eval results, NOTES and tag pending |
| 003 | `issues/003-note-resource-and-prompt.md` | `step-03-resources-and-prompts/` | todo | | | |
| 004 | `issues/004-auth-companies-roles.md` | `step-04-auth/` | todo | | | HITL |
| 005 | `issues/005-neon-sales-schema-read-tools.md` | `step-05-relational-databases/` | todo | | | |
| 006 | `issues/006-production-data-tools.md` | `step-06-neon-production/` | todo | | | |
| 007 | `issues/007-multi-tenancy.md` | `step-07-multi-tenancy/` | todo | | | |
| 008 | `issues/008-semantic-sales-search.md` | `step-08-semantic-search-pgvector/` | todo | | | |
| 009 | `issues/009-fixed-widgets.md` | `step-09-generative-ui-mcp-apps/` | todo | | | HITL visual check |
| 010 | `issues/010-sales-review-skill.md` | `step-10-skills-over-mcp/` | todo | | | |
| 011 | `issues/011-draft-orders-durable-objects.md` | `step-11-durable-objects/` | todo | | | |
| 012 | `issues/012-bulk-order-import-queues.md` | `step-12-queues/` | todo | | | |
| 013 | `issues/013-sales-report-workflow.md` | `step-13-cloudflare-workflows/` | todo | | | |
| 014 | `issues/014-tasks-extension.md` | `step-14-tasks/` | todo | | | |
| 015 | `issues/015-events.md` | `step-15-events/` | todo | | | |
| 016 | `issues/016-security-hardening.md` | `step-16-security-hardening/` | todo | | | HITL security review |
| 017 | `issues/017-testing-evals-observability.md` | `step-17-testing-and-observability/` | todo | | | |
| 018 | `issues/018-deploy-and-client-testing.md` | `step-18-deploy-and-test/` | todo | | | HITL client pass |
| 019 | `issues/019-generative-ui-dashboard.md` | `step-19-generative-ui-dashboard/` | todo | | | HITL visual check |
| 020 | `issues/020-billing-and-distribution.md` | `step-20-billing-and-distribution/` | todo | | | HITL Stripe/directory |
| 021 | `issues/021-capstone-stockroom-inventory.md` | `step-21-capstone-mcp-app/` | todo | | | HITL stranger test |
| 022 | `issues/022-commercial-proposal.md` | `step-21-capstone-mcp-app/` | todo | | | HITL business judgment (not step-22) |

## Hackathon submission checklist (`SUBMITTING.md`)

| Requirement | Status |
|---|---|
| Fork the repo to own GitHub account | Done — `furqaniq/learn-mcp` |
| Fork synced with bootcamp repo (`main` matches upstream) | Done — `main` at `e518e39` |
| Start with Step 00 readiness check | **Done** — `step-00-readiness-check/NOTES.md` complete; `step-00-done` tagged and pushed |
| Build step by step in the fork, code inside `step-NN-.../` | **Steps 01–02** — Step 02 code in `step-02-tool-design/`; Steps 03–21 todo |
| Deploy each step to own Cloudflare as `learn-mcp-step-NN` | **Steps 01–02** — `learn-mcp-step-01` and `learn-mcp-step-02` deployed |
| Screenshots `claude.png` / `chatgpt.png` in the step folder | **Done for Step 01**; Step 02 screenshots pending |
| `NOTES.md` starts with live URL + reflection lines | Step 01 complete; Step 02 NOTES saved (Practice pending, ungraded) |
| Tag each finished step `step-NN-done` and push | `step-00-done` and `step-01-done` tagged and pushed; `step-02-done` pending |
| Do not open PRs on the bootcamp repo | Complied — no PRs opened |
| Submit fork URL via the form | **Not submitted yet** — https://forms.gle/u1m8F7UjDJxk3J9M6 |
| Deadline | Sunday **17 January 2027, 11:59 PM PKT** (extended upstream) |

## Current

- Current: Step 02 code, deployment and `NOTES.md` are done; Claude/ChatGPT screenshots and real-client eval results are pending.
- Next: capture `step-02-tool-design/claude.png` and `chatgpt.png` showing the right notes tool, run the 10 eval prompts and update `evals/tool-selection.json`, then tag `step-02-done`.
- Active blocker: Step 02 screenshots and live client eval results pending.
- Also pending: submit/update the hackathon form with Step 02 once tagged.

## Decisions & blockers

- 2026-12-20 — Synced fork with upstream bootcamp (`e518e39`) and restored bootcamp-owned `AGENTS.md` unchanged. Added a temporary catch-up commit only for the pre-merge restore; bootcamp files are now identical to upstream.
- 2026-12-20 — Adopted the bootcamp's strict `SUBMITTING.md` layout: each step's code lives in its own `step-NN-.../` folder with its own lockfile and `cloudflare.config.ts`, and deploys its own Worker named `learn-mcp-step-NN`. Removed the old root `stockroom-app/` folder.
- 2026-12-20 — The bootcamp moved from Wrangler to the Cloudflare CLI (`cf` 1.2.0) with Vite plugin; Step 01 uses `cf init`, `cf build`, `cf deploy`, `cf workers types`, and `compatibilityDate` in `cloudflare.config.ts`.
- 2026-12-20 — Step 01 tools follow the bootcamp spec: `greet` and `get_time` (not the earlier `ping`/`get_server_info`).
- 2026-12-20 — Upgraded Node from `v24.18.1` to `v24.24.0` (LTS) via nvm, satisfying Step 00's Node 24.22.1+ requirement.
- 2026-12-20 — `learn-mcp-step-01` deployed with `cf deploy` to `https://learn-mcp-step-01.furqaniq.workers.dev`; `tools/list` returns `greet` and `get_time`, and CORS preflight from Claude/ChatGPT origins returns 200.
- 2026-12-20 — Old Workers (`stockroom-app`, `recruiting-ats`) still exist on the account; they are not used by the bootcamp submission and can be deleted optionally.
- 2026-12-20 — Hackathon deadline extended upstream to **17 January 2027**.

## Session log

| Date | Step | Result | Commit | Notes |
|---|---|---|---|---|
| 2026-12-20 | — | synced | `c928a7f` | Merged upstream `e518e39`; restored `AGENTS.md`; synced fork `main`; upgraded Node to 24.24.0 |
| 2026-12-20 | 00 | done | `2599b45` | Tool versions, 7-check answers, hours (15 min) and reflection recorded; tagged `step-00-done` |
| 2026-12-20 | 01 | done | `f44b115` | Rebuilt Step 01 in `step-01-hello-world/` with cf CLI; 8/8 tests pass; deployed `learn-mcp-step-01`; `claude.png` + `chatgpt.png` added; NOTES complete; tagged `step-01-done` |
| 2026-12-20 | 02 | HITL pending | `f39f9f8` | Added notes tools on KV `NOTES`, 20-note idempotent seed, bad-vs-good comparison, eval prompts; 22/22 tests; deployed `learn-mcp-step-02`; NOTES saved with 15 min; awaiting client screenshots/eval and tag |
