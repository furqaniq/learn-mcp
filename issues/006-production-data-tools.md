# 006 — Production Data Tools on Neon

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-06-neon-production/README.md`](../step-06-neon-production/README.md).

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 8–10 hrs
**Labels:** `milestone-2`, `professional`, `data`, `security`
**App path:** `step-06-neon-production/`
**Maps to:** `step-06-neon-production` (course step 06)

## User story

As a sales rep, I can page through orders, read a sales summary, and create a validated order safely, and the database itself prevents cross-company reads.

## What to build

Put the sales schema behind Hyperdrive and add the first write path with database-enforced tenancy.

### Infrastructure

- Hyperdrive binding `HYPERDRIVE` pointing at the Neon database.
- Runtime connects with a least-privilege role that owns no tables and has no `BYPASSRLS`.
- A migration role stays separate and is used only by `npm run migrate`.
- Enable and **force** row-level security on every business table; policies compare `company_id` with `current_setting('app.company_id', true)::uuid`.
- Set `app.company_id` inside the same transaction as every query; never rely on the caller remembering a `WHERE` clause.

### Tools

- `list_orders` — filters (`customer_id`, `status`, date range) and cursor pagination (`limit`, `cursor`), stable ordering by `(ordered_at, id)`.
- `get_sales_summary` — totals by month, product, or customer for a date range.
- `create_order` — validates the customer, line items, quantities, and current product prices; inserts the order and lines in one transaction; returns the order with totals.

## Acceptance criteria

- [ ] A query executed without a `company_id` filter returns zero rows when the tenant setting belongs to another company.
- [ ] The runtime role cannot bypass RLS and cannot alter the schema.
- [ ] Pagination returns every row exactly once across pages and handles an invalid cursor gracefully.
- [ ] `create_order` rolls back completely when any line item is invalid.
- [ ] No SQL string interpolation of user input; all values are parameterized.
- [ ] Integration tests run against a Neon branch with two companies.

## Verification

- Deliberately remove the `WHERE company_id` filter in a test and confirm RLS still returns no foreign rows
- Concurrent pagination test
- Transaction rollback test for an invalid order
- `npm test`

## Deliverables

- Hyperdrive configuration and RLS migrations
- Paginated/summary/transactional tools
- RLS and transaction integration tests
- `NOTES.md` section on the role split and RLS setup

## Blocked by

`issues/005-neon-sales-schema-read-tools.md`

## User stories addressed

- Stockroom step 06 — Production Data Tools on Neon
