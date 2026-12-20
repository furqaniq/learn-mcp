# 007 — Multi-Tenancy by Design

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-07-multi-tenancy/README.md`](../step-07-multi-tenancy/README.md).

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 6–8 hrs
**Labels:** `milestone-2`, `professional`, `security`
**App path:** `step-07-multi-tenancy/`
**Maps to:** `step-07-multi-tenancy` (course step 07)

## User story

As a company admin, I can be certain that my customers, products, orders, and settings are invisible to every other company, including larger clients on a dedicated database.

## What to build

Make the company a first-class request context and prove isolation with automated tests.

- `TENANCY.md`: a decision record comparing shared schema + RLS, schema-per-tenant, and database-per-tenant. Record the choice: shared schema with RLS for most companies, and a dedicated Neon database for an enterprise tier.
- Tenant module that resolves `{ companyId, userId, role, tier }` once per request from the verified token and passes it to every handler.
- Helpers: `tenantKey()` for KV, `tenantObjectName()` for Durable Objects, and a `TenantEnvelope` type for queue messages, Workflow params, tasks, and events.
- Tenant router: shared-tier requests use the shared Hyperdrive config; enterprise requests use a dedicated Hyperdrive config and database with the same migrations applied.
- Tools: `list_my_companies`, `get_company_settings`, `update_company_settings` (admin only, cached at `company:<companyId>:settings`), `invite_member`, `remove_member` (admin only).
- `test/tenancy/`: two companies — one shared, one dedicated — that attempt guessed IDs, cross-company list calls, and tampered tenant claims.

## Acceptance criteria

- [ ] No tool handler accepts a `company_id` from user input as authority; the value always comes from the verified tenant context.
- [ ] Every query, KV key, Durable Object name, queue message, and Workflow parameter carries the company.
- [ ] `list_my_companies` only returns companies the caller belongs to.
- [ ] Settings updates are admin-only and visible to the correct company after the KV cache is refreshed.
- [ ] Automated tests prove Company A cannot read or mutate Company B's customers, orders, settings, or notes.
- [ ] Dedicated-tier tests run against a second database with the same migrations.
- [ ] `TENANCY.md` records the trade-offs and the upgrade path for an enterprise client.

## Verification

- Run the cross-tenant suite against shared and dedicated tiers
- Attempt a guessed order ID and a tampered token claim
- Confirm the KV settings key and DO names include the company
- `npm test`

## Deliverables

- `step-07-multi-tenancy/TENANCY.md`
- Tenant module, router, and helpers
- Company administration tools
- `test/tenancy/` isolation suite

## Blocked by

`issues/004-auth-companies-roles.md`, `issues/006-production-data-tools.md`

## User stories addressed

- Stockroom step 07 — Multi-Tenancy
