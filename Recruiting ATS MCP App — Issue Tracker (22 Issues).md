# Recruiting/ATS MCP App — Issue Tracker

Issues 1–21 map directly to the steps in [panaversity/learn-mcp](https://github.com/panaversity/learn-mcp), adapted to a Recruiting/ATS domain. Issue 22 is the commercial proposal, due alongside the capstone. Copy each into a GitHub issue in your fork.

---

## Suggested GitHub Setup

Create these milestones to track progress against the course's own pacing, and apply the labels noted under each issue.

| Milestone | Issues | Completion level |
| --- | --- | --- |
| 1. A remote MCP server | 1–4 | Foundation |
| 2. Multi-tenant data & retrieval | 5–8 | Professional |
| 3. Screens and know-how | 9–10 | Professional |
| 4. State and long work | 11–15 | Advanced |
| 5. Production | 16–18 | Advanced |
| 6. A product | 19–22 | Advanced |

Total estimated effort: \~155 hours (course estimate: 125–164 hours for steps 1–21, plus the proposal).

## Issue 1 — Hello World: Minimal Remote MCP Server

**Maps to:** step-01-hello-world **Tasks:**

- Scaffold a Cloudflare Workers MCP server with `createMcpHandler`
- Add one trivial tool (e.g. `ping` or `get_server_info`)
- Deploy to Cloudflare and connect it in Claude Desktop **Acceptance criteria:** Server responds in Claude Desktop; deployed URL works.

**Depends on:** None — starting point · **Est:** 4–6 hrs · **Labels:** `milestone-1`, `foundation`

## Issue 2 — Designing Good Tools

**Maps to:** step-02-tool-design **Tasks:**

- Design first-pass tools: `search_candidates`, `search_jobs`, `create_application`
- Write clear tool descriptions and input schemas the model can reason about
- Store data in Workers KV for now (no real DB yet) **Acceptance criteria:** Model reliably picks the right tool from natural-language prompts.

**Depends on:** #1 · **Est:** 4–5 hrs · **Labels:** `milestone-1`, `foundation`

## Issue 3 — Resources and Prompts

**Maps to:** step-03-resources-and-prompts **Tasks:**

- Add a resource exposing a job posting as structured content
- Add a prompt template for "draft interview questions for this role" **Acceptance criteria:** Resources and prompts show up and work alongside tools in Claude.

**Depends on:** #2 · **Est:** 3–4 hrs · **Labels:** `milestone-1`, `foundation`

## Issue 4 — Auth: Sign-in, Agencies, Roles

**Maps to:** step-04-auth **Tasks:**

- Add Better Auth with D1
- Model tenants as **agencies** (companies using the ATS)
- Add roles: `recruiter`, `hiring_manager`, `admin` **Acceptance criteria:** Sign-in works end-to-end; tools respect role-based access.

**Depends on:** #1 · **Est:** 8–10 hrs · **Labels:** `milestone-1`, `foundation`, `security`

## Issue 5 — Relational Database Design (3NF)

**Maps to:** step-05-relational-databases **Tasks:**

- Design Neon schema: `candidates`, `jobs`, `applications`, `interviews`, `agencies`
- Normalize through 3rd normal form
- Add read-only tools over the schema **Acceptance criteria:** Schema passes a 3NF review; read tools return correct joined data.

**Depends on:** #4 · **Est:** 8–10 hrs · **Labels:** `milestone-2`, `professional`, `data`

## Issue 6 — Production Data Tools on Neon

**Maps to:** step-06-neon-production **Tasks:**

- Add Hyperdrive for pooled connections
- Add paginated tools (e.g. `list_candidates` with cursor paging)
- Add transactional tools (e.g. `move_application_stage`)
- Turn on forced row-level security **Acceptance criteria:** RLS blocks cross-tenant reads even if a query forgets the filter.

**Depends on:** #5 · **Est:** 8–10 hrs · **Labels:** `milestone-2`, `professional`, `data`, `security`

## Issue 7 — Multi-Tenancy

**Maps to:** step-07-multi-tenancy **Tasks:**

- Make agency ID flow through every tool call
- Decide shared vs. dedicated DB model for larger agency clients
- Write cross-tenant isolation tests **Acceptance criteria:** Automated test proves Agency A cannot see Agency B's candidates.

**Depends on:** #4, #6 · **Est:** 6–8 hrs · **Labels:** `milestone-2`, `professional`, `security`

## Issue 8 — Semantic Search Over Candidates

**Maps to:** step-08-semantic-search-pgvector **Tasks:**

- Embed resumes/candidate profiles with `bge-m3` on Workers AI
- Add `find_candidates_by_skill` tool using pgvector, scoped per tenant
- Make answers cite source resume fields or abstain if no good match
- Build a small question set to evaluate retrieval quality **Acceptance criteria:** "Find React developers with 3+ years" returns relevant, cited candidates only from the caller's agency.

**Depends on:** #7 · **Est:** 10–12 hrs · **Labels:** `milestone-2`, `professional`, `search`, `ai`

## Issue 9 — Generative UI: Fixed Widgets

**Maps to:** step-09-generative-ui-mcp-apps **Tasks:**

- Build a candidate pipeline widget (kanban-style by stage)
- Build an interview scheduler widget
- Return these as MCP Apps UI from relevant tools **Acceptance criteria:** Widgets render inside Claude and ChatGPT chat.

**Depends on:** #2, #5 · **Est:** 5–6 hrs · **Labels:** `milestone-3`, `professional`, `ui`

## Issue 10 — Skills Over MCP

**Maps to:** step-10-skills-over-mcp **Tasks:**

- Ship a "resume screening" skill alongside the server
- Add the plain-tool fallback for clients without skills support **Acceptance criteria:** Skill loads and improves screening consistency; fallback still works.

**Depends on:** #9 · **Est:** 3–4 hrs · **Labels:** `milestone-3`, `professional`, `skills`

## Issue 11 — Per-User State with Durable Objects

**Maps to:** step-11-durable-objects **Tasks:**

- Store in-progress (draft) applications in a Durable Object
- Add rate limiting to prevent duplicate rapid submissions **Acceptance criteria:** Draft state persists correctly per user; rate limit triggers as expected.

**Depends on:** #7 · **Est:** 5–6 hrs · **Labels:** `milestone-4`, `advanced`, `state`

## Issue 12 — Background Work with Queues

**Maps to:** step-12-queues **Tasks:**

- Add bulk resume import (CSV or batch upload) processed via Queues
- Add retry handling for failed parses **Acceptance criteria:** A 100-row import completes reliably with visible progress and retries.

**Depends on:** #6 · **Est:** 5–6 hrs · **Labels:** `milestone-4`, `advanced`, `background-jobs`

## Issue 13 — Durable Jobs with Workflows

**Maps to:** step-13-cloudflare-workflows **Tasks:**

- Model the hiring pipeline (screen → interview → offer) as a Cloudflare Workflow
- Add a tool to start the workflow and a tool to check its status **Acceptance criteria:** Workflow survives a restart mid-way and resumes correctly.

**Depends on:** #11, #12 · **Est:** 6–8 hrs · **Labels:** `milestone-4`, `advanced`, `workflows`

## Issue 14 — Long-Running Work with Tasks

**Maps to:** step-14-tasks **Tasks:**

- Use the Tasks extension for long resume-parsing jobs
- Add plain-tool fallback given limited client support **Acceptance criteria:** Task status is checkable; fallback behaves sensibly.

**Depends on:** #13 · **Est:** 3–4 hrs (lighter step) · **Labels:** `milestone-4`, `advanced`, `tasks-ext`

## Issue 15 — Events

**Maps to:** step-15-events **Tasks:**

- Emit events on new application and stage change
- Add plain-tool fallback for notification checking **Acceptance criteria:** Event fires correctly; fallback polling tool works.

**Depends on:** #13 · **Est:** 3–4 hrs (lighter step) · **Labels:** `milestone-4`, `advanced`, `events`

## Issue 16 — Security Hardening

**Maps to:** step-16-security-hardening **Tasks:**

- Write a threat model (who could attack this ATS, and how)
- Enforce least-privilege per tool (e.g. hiring managers can't delete candidates)
- Add prompt-injection defenses for untrusted resume/cover-letter text
- Audit secrets handling **Acceptance criteria:** A malicious resume body cannot hijack tool behavior; audit log captures sensitive actions.

**Depends on:** #4, #6, #7 — revisit after every later issue · **Est:** 8–10 hrs · **Labels:** `milestone-5`, `advanced`, `security`

## Issue 17 — Testing, Evals, and Observability

**Maps to:** step-17-testing-and-observability **Tasks:**

- Add Workers runtime tests
- Build a tool-selection eval set (does the model pick the right tool for ATS tasks?)
- Add logging/tracing **Acceptance criteria:** CI runs tests and evals; traces are visible for a sample request.

**Depends on:** #16 · **Est:** 6–8 hrs · **Labels:** `milestone-5`, `advanced`, `testing`

## Issue 18 — Deploy and Test Across Clients

**Maps to:** step-18-deploy-and-test **Tasks:**

- Final deploy to Cloudflare Workers (production)
- Full test pass in claude.ai, Claude Desktop, and ChatGPT developer mode **Acceptance criteria:** All core flows (search, apply, schedule, pipeline) work in all three clients.

**Depends on:** #17 · **Est:** 4–6 hrs (plus a short deploy pass after most earlier issues) · **Labels:** `milestone-5`, `advanced`, `deployment`

## Issue 19 — Generative UI Dashboard

**Maps to:** step-19-generative-ui-dashboard **Tasks:**

- Build a library of small approved widgets (funnel chart, candidate card, interview calendar)
- Let the model compose a hiring dashboard from them, filled with live Neon data
- Validate every composed part/field server-side **Acceptance criteria:** "Show me this week's hiring pipeline" renders a correct, safe dashboard.

**Depends on:** #6, #9 · **Est:** 10–12 hrs · **Labels:** `milestone-6`, `advanced`, `ui`, `dashboard`

## Issue 20 — Billing and Distribution

**Maps to:** step-20-billing-and-distribution **Tasks:**

- Add Stripe (test mode) plans, e.g. per-seat or per-active-job pricing
- Enforce usage limits on every call
- Prepare listing metadata for Claude's and ChatGPT's directories **Acceptance criteria:** A test-mode subscription gates access correctly; limits enforced server-side.

**Depends on:** #7, #18 · **Est:** 8–10 hrs · **Labels:** `milestone-6`, `advanced`, `billing`

## Issue 21 — Capstone: Complete Client-Ready ATS

**Maps to:** step-21-capstone-mcp-app **Tasks:**

- Integrate everything above into one coherent, deployed MCP app
- Add any extra feature a real agency client would need (e.g. interview feedback forms, offer letter generation)
- Final security and tenant-isolation pass **Acceptance criteria:** A stranger could sign up, onboard a job, and run a hiring pipeline end-to-end without your help.

**Depends on:** #1–#20 (all prior issues) · **Est:** 15–20 hrs · **Labels:** `milestone-6`, `advanced`, `capstone`

## Issue 22 — Commercial Proposal

**Not a course step — hackathon-specific deliverable.** **Tasks:**

- Name a believable target customer (e.g. a 10–30 person recruiting agency or a startup hiring team)
- Define pricing (e.g. $49–99/mo per active job, or per-seat tiers)
- Write a one-page pitch: problem, solution, why MCP/Claude-native matters, ROI case
- Include a rough cost-to-serve estimate (Cloudflare/Neon/Workers AI usage at your target customer's scale) **Acceptance criteria:** A non-technical reader could decide, from this document alone, whether they'd buy.

**Depends on:** #21 · **Est:** 4–6 hrs · **Labels:** `capstone`, `business`
