# 009 — Generative UI: Fixed Widgets

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 9)

**Milestone:** 3 — Screens and know-how · **Type:** HITL · **Estimate:** 5–6 hrs
**Labels:** `milestone-3`, `professional`, `ui`
**App path:** `recruiting-ats/`
**Maps to:** `step-09-generative-ui-mcp-apps` (course step 09)

## User story

As a recruiter, when I ask for the pipeline or an interview schedule, an interactive widget appears in the chat showing only my agency's data.

## What to build

Add two MCP Apps widgets using React and `@modelcontextprotocol/ext-apps`, served by tools as UI resources.

### Widgets

- **Candidate pipeline** — kanban columns for `screen`, `interview`, `offer`, and `rejected`, with candidate cards, counts, and a way to select an application.
- **Interview scheduler** — upcoming interviews plus a form to schedule one (candidate, job, interviewer, date/time, duration, mode).

### Tools

- `get_pipeline` — optional `job_id`; returns the pipeline widget with tenant-scoped live data.
- `schedule_interview` — validates the application, interviewer, and time; writes the interview; returns a confirmation widget.
- `list_upcoming_interviews` — returns the scheduler widget.

Every widget must also return a readable text fallback for clients without MCP Apps support, and all data must come from the request's tenant context.

## Acceptance criteria

- [ ] Both widgets render inside Claude and ChatGPT without console errors.
- [ ] The widgets show only the caller's agency data; a guessed application/job ID cannot pull foreign rows.
- [ ] Scheduling rejects past times, unknown applications, and non-member interviewers with an actionable error.
- [ ] A successful schedule appears in the widget and in `list_upcoming_interviews`.
- [ ] Text fallback is present and readable when UI support is unavailable.
- [ ] Widget bundles are built by the project's build script and served as MCP Apps resources.

## Verification

- Manual visual check in Claude and ChatGPT (screenshots in `recruiting-ats/ui/`)
- Schedule an interview, refresh the widget, verify it persists
- Cross-agency attempt from a second user
- `npm test` — tool validation and payload scoping

## Deliverables

- React widget sources and build configuration
- `get_pipeline`, `schedule_interview`, `list_upcoming_interviews`
- Screenshots of both widgets in each client
- `NOTES.md` section on the UI resource flow

## Blocked by

`issues/002-recruiting-tools-kv.md`, `issues/005-neon-schema-read-tools.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- PRD Issue 9 — Generative UI: Fixed Widgets
