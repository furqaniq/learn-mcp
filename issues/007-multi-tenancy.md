# 007 — Multi-Tenancy by Design

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 7)

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 6–8 hrs
**Labels:** `milestone-2`, `professional`, `security`
**App path:** `recruiting-ats/`
**Maps to:** `step-07-multi-tenancy` (course step 07)

## User story

As an agency admin, I can be certain that my candidates and applications are invisible to every other agency, including larger clients on a dedicated database.

## What to build

Make the agency a first-class request context and prove isolation with automated tests.

- `TENANCY.md`: a decision record comparing shared schema + RLS, schema-per-tenant, and database-per-tenant. Record the choice: shared schema with RLS for the default tier, dedicated Neon database for an enterprise tier.
- Tenant module that resolves `{ agencyId, userId, role, tier }` once per request from the verified token and passes it to every handler.
- Helpers: `tenantKey()` for KV, `tenantObjectName()` for Durable Objects, and a `TenantEnvelope` type for queue messages, Workflow params, tasks, and events.
- Tenant router: shared-tier requests use the shared Hyperdrive config; enterprise requests use a dedicated Hyperdrive config and database with the same migrations applied.
- Tools: `list_my_agencies`, `get_agency_settings`, `update_agency_settings` (admin only, cached at `agency:<agencyId>:settings`), `invite_member`, `remove_member` (admin only).
- `test/tenancy/`: two agencies — one shared, one dedicated — that attempt guessed IDs, cross-agency list calls, and tampered tenant claims.

## Acceptance criteria

- [ ] No tool handler accepts an `agency_id` from user input as authority; the value always comes from the verified tenant context.
- [ ] Every query, KV key, Durable Object name, queue message, and Workflow parameter carries the agency.
- [ ] `list_my_agencies` only returns agencies the caller belongs to.
- [ ] Settings updates are admin-only and visible to the correct agency after the KV cache is refreshed.
- [ ] Automated tests prove Agency A cannot read or mutate Agency B's candidates, jobs, applications, or settings.
- [ ] Dedicated-tier tests run against a second database with the same migrations.
- [ ] `TENANCY.md` records the trade-offs and the upgrade path for an enterprise client.

## Verification

- Run the cross-tenant suite against shared and dedicated tiers
- Attempt a guessed application ID and a tampered token claim
- Confirm the KV settings key and DO names include the agency
- `npm test`

## Deliverables

- `recruiting-ats/TENANCY.md`
- Tenant module, router, and helpers
- Agency administration tools
- `test/tenancy/` isolation suite

## Blocked by

`issues/004-auth-agencies-roles.md`, `issues/006-production-data-tools.md`

## User stories addressed

- PRD Issue 7 — Multi-Tenancy
