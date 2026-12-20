# 012 — Bulk Order Import with Queues

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-12-queues/README.md`](../step-12-queues/README.md).

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 5–6 hrs
**Labels:** `milestone-4`, `advanced`, `background-jobs`
**App path:** `step-12-queues/`
**Maps to:** `step-12-queues` (course step 12)

## User story

As a sales rep, I can paste a CSV of orders, get an import ID immediately, and check progress while the server processes the rows reliably in the background.

## What to build

Add a queue-backed bulk order import.

### Tool

- `bulk_import_orders` — input `{ csv: string }`; validates the header (`customer_email,product_sku,quantity,ordered_at`) and a size limit (for example, 100 rows / 100 KB).
- Splits rows into batches, sends `TenantEnvelope` messages to the `learn-mcp-step-12-order-imports` queue, records an `imports` row, and returns `{ import_id }`.
- `get_import_status` — returns `status`, `rows_total`, `rows_done`, `rows_failed`, and a bounded list of row errors.

### Consumer

- Resolves customer and product by company-scoped identifiers, inserts orders and order_items with `company_id` from the envelope, never from the CSV.
- Idempotent on `(import_id, row_number)` so queue retries cannot duplicate orders.
- Retries transient failures with backoff; records permanent row errors and continues.

### Schema

- `imports` — `id`, `company_id`, `status`, `rows_total`, `rows_done`, `rows_failed`, `errors jsonb`, `created_at`, `updated_at`.
- Force RLS on `imports`.

## Acceptance criteria

- [ ] A 100-row import completes reliably and `get_import_status` reaches a terminal state.
- [ ] Re-delivering the same batch does not create duplicate orders.
- [ ] Malformed rows are reported with row numbers while valid rows still import.
- [ ] A user cannot read another company's import status by guessing an import ID.
- [ ] Queue payloads carry the tenant envelope and no unnecessary customer data.
- [ ] `NOTES.md` documents the CSV format, limits, and how this would move to pre-signed uploads when MCP file uploads are available.

## Verification

- Import a 100-row fixture and poll status
- Force a consumer retry and compare order counts
- Cross-company status lookup
- `npm test` — parser, idempotency, status aggregation

## Deliverables

- Queue producer/consumer and `imports` migration
- Import tools and tests
- Sample CSV fixture
- `NOTES.md` import section

## Blocked by

`issues/006-production-data-tools.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- Stockroom step 12 — Background Work with Queues
