# 014 — Long-Running Work with the Tasks Extension

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-14-tasks/README.md`](../step-14-tasks/README.md).

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 3–4 hrs
**Labels:** `milestone-4`, `advanced`, `tasks-ext`
**App path:** `stockroom-app/`
**Maps to:** `step-14-tasks` (course step 14)

## User story

As a sales manager, I can start a long sales-report run and check its progress from the chat, even if my client only supports plain tools.

## What to build

Expose the sales report from issue 013 as an MCP Task and keep a plain-tool fallback.

### Task path

- `start_sales_report` returns a task handle tied to the company and report run.
- Task status via the Tasks extension (`tasks/get`), including progress, result, and errors.
- Cancelling the task terminates the underlying Workflow run and leaves no partial report.
- A `TaskStatus` widget renders progress and then the report.

### Fallback path

- `start_sales_report` and `get_report_status` remain callable as plain tools.
- The fallback returns the same status shape and a clear message when Tasks are unsupported.

## Acceptance criteria

- [ ] Starting a report returns a handle or task ID that can be polled.
- [ ] Progress moves through documented states and ends in `completed` or `failed`.
- [ ] Cancellation stops the run; no partial report is published.
- [ ] The plain-tool fallback works in a client without Tasks support.
- [ ] A task/handle from another company cannot be read or cancelled.
- [ ] Tests cover completion, failure, cancellation, and tenant checks.

## Verification

- Run a report with a large fixture and poll status
- Cancel mid-run and confirm no partial report
- Test the fallback in a client without Tasks
- `npm test`

## Deliverables

- Task registration/handlers
- Fallback tools
- Progress widget
- `NOTES.md` section on client support and fallback behavior

## Blocked by

`issues/013-sales-report-workflow.md`

## User stories addressed

- Stockroom step 14 — Long-Running Work with Tasks
