# 013 — Durable Hiring Pipeline with Workflows

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 13)

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 6–8 hrs
**Labels:** `milestone-4`, `advanced`, `workflows`
**App path:** `recruiting-ats/`
**Maps to:** `step-13-cloudflare-workflows` (course step 13)

## User story

As a hiring manager, I can start a hiring pipeline for an application and check on it later; the pipeline survives a Worker restart and waits for human approval before an offer.

## What to build

Model the hiring pipeline as a Cloudflare Workflow.

### Workflow

- `HiringPipeline` instance per application, with steps: `screen` → `interview` → `offer` → `hired`.
- The `interview` step waits for an interview to be completed; the `offer` step waits for an approval event before advancing.
- Each step is idempotent and stores progress in Neon (or Workflow state) so a restart resumes rather than repeats side effects.
- Tenant identity travels in the Workflow parameters as a `TenantEnvelope`; every DB write re-establishes `app.agency_id`.

### Tools

- `start_hiring_pipeline` — `{ application_id }`; validates tenant/role and returns `{ run_id }`.
- `get_pipeline_status` — `{ run_id }`; returns the current step, timestamps, and any waiting reason.
- `approve_offer` — `{ run_id, decision: "approve" | "reject", note? }`; sends the event the offer step waits for.

## Acceptance criteria

- [ ] Starting a pipeline returns a run ID and creates the expected Workflow instance.
- [ ] Status reports the correct step before, during, and after a restart.
- [ ] A restart mid-interview resumes without duplicating interviews or stage changes.
- [ ] `approve_offer` advances only the matching run and rejects a foreign or unknown run ID.
- [ ] Re-sending the same approval is idempotent.
- [ ] Tests cover the happy path, a restart, and cross-tenant access.

## Verification

- Start a pipeline in `wrangler dev`, restart the dev server mid-run, check status
- Simulate approval/rejection and inspect the application stage
- Cross-agency run ID lookup
- `npm test` — Workflow step and idempotency tests

## Deliverables

- Workflow definition and bindings
- Three pipeline tools
- Integration tests
- `NOTES.md` section on the pipeline state machine and restart behavior

## Blocked by

`issues/011-draft-applications-durable-objects.md`, `issues/012-bulk-resume-import-queues.md`

## User stories addressed

- PRD Issue 13 — Durable Jobs with Workflows
