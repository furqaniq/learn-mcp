# 002 — Recruiting Tools on Workers KV

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 2)

**Milestone:** 1 — A remote MCP server · **Type:** AFK · **Estimate:** 4–5 hrs
**Labels:** `milestone-1`, `foundation`
**App path:** `recruiting-ats/`
**Maps to:** `step-02-tool-design` (course step 02)

## User story

As a recruiter, I can ask for candidates, jobs, or a new application in natural language and the model picks the right tool, using temporary KV storage before the real database exists.

## What to build

Replace the hello-world tools with a first recruiting toolset backed by Workers KV. Seed realistic data so the model can be evaluated on tool selection. This store is deliberately temporary; issue 005 replaces it with Neon.

### Tools

- `search_candidates` — input `{ query?: string, skills?: string[], location?: string, min_years?: number, limit?: number }`; returns candidate summaries with `id`, `name`, `headline`, `skills`, `years_experience`, `location`.
- `search_jobs` — input `{ query?: string, department?: string, location?: string, status?: "open" | "closed", limit?: number }`; returns job summaries.
- `create_application` — input `{ candidate_id: string, job_id: string, source?: string }`; creates an application in stage `screen` and returns it.

### Storage

- KV binding `RECRUITING_KV`.
- Keys: `candidate:<id>`, `job:<id>`, `application:<id>`.
- Seed at least 20 candidates, 8 jobs, and 10 applications via `npm run seed`.
- Validate every input with Zod 4; return structured, recoverable tool errors instead of throwing for expected failures.

## Acceptance criteria

- [ ] All three tools have descriptions and schemas precise enough for the model to choose between them.
- [ ] A 10-prompt tool-selection eval scores at least 8/10 correct tool choices.
- [ ] `create_application` rejects an unknown candidate or job, and rejects a duplicate candidate/job pair, with an actionable error.
- [ ] `search_candidates` filters by skill, location, and minimum years together.
- [ ] `npm run seed` is idempotent and documented in `NOTES.md`.
- [ ] No request data is stored in module scope.

## Verification

- `npm test` — tool schema tests, duplicate-application test, filter tests
- Manual prompts in Claude and ChatGPT: "Find React developers in Lahore", "Show open backend jobs", "Apply candidate C-104 to job J-3"
- Record the eval prompts and results in `recruiting-ats/evals/tool-selection.json`

## Deliverables

- Updated server with the three tools
- Seed script and sample data
- `recruiting-ats/evals/tool-selection.json`
- `NOTES.md` entry covering the KV layout and its temporary status

## Blocked by

`issues/001-minimal-remote-mcp-server.md`

## User stories addressed

- PRD Issue 2 — Designing Good Tools
