# 006 — Production Data Tools on Neon

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 6)

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 8–10 hrs
**Labels:** `milestone-2`, `professional`, `data`, `security`
**App path:** `recruiting-ats/`
**Maps to:** `step-06-neon-production` (course step 06)

## User story

As a recruiter, I can page through candidates and move an application through the pipeline safely, and the database itself prevents cross-agency reads.

## What to build

Put the schema behind Hyperdrive and add the first write path with database-enforced tenancy.

### Infrastructure

- Hyperdrive binding `HYPERDRIVE` pointing at the Neon database.
- Runtime connects with a least-privilege role that owns no tables and has no `BYPASSRLS`.
- A migration role remains separate and is used only by `npm run migrate`.
- Enable and **force** row-level security on every business table; policies compare `agency_id` with `current_setting('app.agency_id', true)::uuid`.
- Set `app.agency_id` inside the same transaction as every query; never rely on the caller remembering a `WHERE` clause.

### Tools

- `list_candidates` — cursor pagination (`limit`, `cursor`), stable ordering by `(created_at, id)`, optional skill/location filters.
- `get_application` — application with candidate, job, stage history, and interviews.
- `move_application_stage` — transactional; allowed transitions: `screen → interview`, `interview → offer`, `offer → hired`, and `screen|interview|offer → rejected`. Invalid transitions return a conflict error and roll back.

## Acceptance criteria

- [ ] A query executed without an `agency_id` filter returns zero rows when the tenant setting belongs to another agency.
- [ ] The runtime role cannot bypass RLS and cannot alter the schema.
- [ ] Pagination returns every row exactly once across pages and handles an invalid cursor gracefully.
- [ ] `move_application_stage` commits only valid transitions; a failed transition leaves the row unchanged.
- [ ] No SQL string interpolation of user input; all values are parameterized.
- [ ] Integration tests run against a Neon branch with two agencies.

## Verification

- Deliberately remove the `WHERE agency_id` filter in a test and confirm RLS still returns no foreign rows
- Concurrent pagination test
- Transaction rollback test for an invalid stage move
- `npm test`

## Deliverables

- Hyperdrive configuration and RLS migrations
- Paginated/transactional tools
- RLS and transaction integration tests
- `NOTES.md` section on the role split and RLS setup

## Blocked by

`issues/005-neon-schema-read-tools.md`

## User stories addressed

- PRD Issue 6 — Production Data Tools on Neon
