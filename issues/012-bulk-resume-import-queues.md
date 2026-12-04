# 012 — Bulk Resume Import with Queues

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 12)

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 5–6 hrs
**Labels:** `milestone-4`, `advanced`, `background-jobs`
**App path:** `recruiting-ats/`
**Maps to:** `step-12-queues` (course step 12)

## User story

As a recruiter, I can paste a CSV of candidates, get an import ID immediately, and check progress while the server processes the rows reliably in the background.

## What to build

Add a queue-backed bulk candidate import.

### Tool

- `bulk_import_candidates` — input `{ csv: string }`; validates the header (`name,email,headline,skills,years_experience,location`) and a size limit (for example, 100 rows / 100 KB).
- Splits rows into batches, sends `TenantEnvelope` messages to the `recruiting-ats-candidate-imports` queue, records an `imports` row, and returns `{ import_id }`.
- `get_import_status` — returns `status`, `rows_total`, `rows_done`, `rows_failed`, and a bounded list of row errors.

### Consumer

- Inserts candidates and their skills with `agency_id` from the envelope, never from the CSV.
- Idempotent on `(import_id, row_number)` so queue retries cannot duplicate candidates.
- Retries transient failures with backoff; records permanent row errors and continues.

### Schema

- `imports` — `id`, `agency_id`, `status`, `rows_total`, `rows_done`, `rows_failed`, `errors jsonb`, `created_at`, `updated_at`.
- Force RLS on `imports`.

## Acceptance criteria

- [ ] A 100-row import completes reliably and `get_import_status` reaches a terminal state.
- [ ] Re-delivering the same batch does not create duplicate candidates.
- [ ] Malformed rows are reported with row numbers while valid rows still import.
- [ ] A user cannot read another agency's import status by guessing an import ID.
- [ ] Queue payloads carry the tenant envelope and no unnecessary personal data.
- [ ] `NOTES.md` documents the CSV format, limits, and how this would move to pre-signed uploads when MCP file uploads are available.

## Verification

- Import a 100-row fixture and poll status
- Force a consumer retry and compare candidate counts
- Cross-agency status lookup
- `npm test` — parser, idempotency, status aggregation

## Deliverables

- Queue producer/consumer and `imports` migration
- Import tools and tests
- Sample CSV fixture
- `NOTES.md` import section

## Blocked by

`issues/006-production-data-tools.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- PRD Issue 12 — Background Work with Queues
