# 014 — Long-Running Work with the Tasks Extension

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 14)

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 3–4 hrs
**Labels:** `milestone-4`, `advanced`, `tasks-ext`
**App path:** `recruiting-ats/`
**Maps to:** `step-14-tasks` (course step 14)

## User story

As a recruiter, I can start a long resume-parsing job and check its progress from the chat, even if my client only supports plain tools.

## What to build

Expose a long-running resume parse as an MCP Task, backed by the existing Workflow/DO machinery, and keep a plain-tool fallback.

### Task path

- `start_resume_parse` — `{ candidate_id }`; returns a task handle tied to the tenant and candidate.
- Task status via the Tasks extension (`tasks/get`), including progress, result, and errors.
- Cancelling the task terminates the underlying run and leaves the candidate unchanged.
- A `TaskStatus` widget renders progress and then the parsed profile for clients with UI support.

### Fallback path

- `start_resume_parse` and `get_resume_parse_status` remain callable as plain tools.
- The fallback returns the same status shape and a clear message when Tasks are unsupported.

## Acceptance criteria

- [ ] Starting a parse returns a handle or task ID that can be polled.
- [ ] Progress moves through documented states and ends in `completed` or `failed`.
- [ ] Cancellation stops the run; no partial candidate update is committed.
- [ ] The plain-tool fallback works in a client without Tasks support.
- [ ] A task/handle from another agency cannot be read or cancelled.
- [ ] Tests cover completion, failure, cancellation, and tenant checks.

## Verification

- Run a parse with a large fixture and poll status
- Cancel mid-run and confirm no partial write
- Test the fallback in a client without Tasks
- `npm test`

## Deliverables

- Task registration/handlers
- Fallback tools
- Progress widget
- `NOTES.md` section on client support and fallback behavior

## Blocked by

`issues/013-hiring-pipeline-workflow.md`

## User stories addressed

- PRD Issue 14 — Long-Running Work with Tasks
