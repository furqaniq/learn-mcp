# 013 — Durable Sales Reports with Workflows

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-13-cloudflare-workflows/README.md`](../step-13-cloudflare-workflows/README.md).

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 6–8 hrs
**Labels:** `milestone-4`, `advanced`, `workflows`
**App path:** `step-13-cloudflare-workflows/`
**Maps to:** `step-13-cloudflare-workflows` (course step 13)

## User story

As a sales manager, I can start a yearly sales report and check on it later; the report survives a Worker restart and waits for my approval before it is published.

## What to build

Model the sales report as a Cloudflare Workflow.

### Workflow

- `generate_sales_report` instance per company and period, with steps: `collect` → `summarize` → `await_approval` → `publish`.
- Reads a year of Neon sales data in pages, computes monthly/product/customer summaries, and saves the finished report to Neon.
- The `publish` step waits for an approval event before marking the report visible.
- Each step is idempotent and stores progress so a restart resumes rather than repeats side effects.
- Tenant identity travels in the Workflow parameters as a `TenantEnvelope`; every DB write re-establishes `app.company_id`.

### Tools

- `start_sales_report` — `{ period_start, period_end }`; validates company/role and returns `{ run_id }`.
- `get_report_status` — `{ run_id }`; returns the current step, timestamps, and the report when done.
- `approve_report` — `{ run_id, decision: "approve" | "reject", note? }`; sends the event the publish step waits for.

## Acceptance criteria

- [ ] Starting a report returns a run ID and creates the expected Workflow instance.
- [ ] Status reports the correct step before, during, and after a restart.
- [ ] A restart mid-collection resumes without duplicating rows or partial reports.
- [ ] `approve_report` advances only the matching run and rejects a foreign or unknown run ID.
- [ ] Re-sending the same approval is idempotent.
- [ ] Only an `admin` or `manager` can approve; a `member` can start and view their company's report.
- [ ] Tests cover the happy path, a restart, and cross-company access.

## Verification

- Start a report in `wrangler dev`, restart the dev server mid-run, check status
- Simulate approval/rejection and inspect the saved report
- Cross-company run ID lookup
- `npm test` — Workflow step and idempotency tests

## Deliverables

- Workflow definition and bindings
- Three report tools
- Integration tests
- `NOTES.md` section on the report state machine and restart behavior

## Blocked by

`issues/011-draft-orders-durable-objects.md`, `issues/012-bulk-order-import-queues.md`

## User stories addressed

- Stockroom step 13 — Durable Jobs with Workflows
