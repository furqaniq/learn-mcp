# 011 — Per-User State with Durable Objects

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-11-durable-objects/README.md`](../step-11-durable-objects/README.md).

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 5–6 hrs
**Labels:** `milestone-4`, `advanced`, `state`
**App path:** `step-11-durable-objects/`
**Maps to:** `step-11-durable-objects` (course step 11)

## User story

As a sales rep, I can build an order over several chat turns, review it, and submit it once, without duplicate rapid submissions.

## What to build

Add a `UserState` Durable Object, one per company + user, holding a draft order and a rate-limit counter.

### Tools

- `add_to_draft` — `{ customer_id, items: [{ product_id, quantity }], notes? }`; validates customer/products belong to the company; merges into the draft.
- `view_draft` — returns the current draft and missing required fields.
- `clear_draft` — deletes the draft.
- `submit_draft` — validates, creates the order transactionally through `create_order`, clears the draft, and returns the created order.
- Every write tool checks the rate limit first (for example, 5 submissions per minute per user) and returns a structured `rate_limited` error with `retry_after_seconds`.

### State

- DO name derived from `tenantObjectName("user-state", companyId, userId)`.
- Draft survives across requests but not forever: an alarm clears drafts untouched for 24 hours.
- No draft content is stored in KV or module scope.

## Acceptance criteria

- [ ] A draft created in one call is visible in the next call for the same user.
- [ ] Another user in the same company cannot see the draft; a user in another company cannot address the DO by guessing a name.
- [ ] `submit_draft` creates exactly one order even under concurrent duplicate calls.
- [ ] The rate limit triggers at the documented threshold and does not block reads.
- [ ] The alarm clears a stale draft and logs the cleanup without exposing customer data.
- [ ] Tests use the Workers Vitest plugin's Durable Object support.

## Verification

- Multi-turn draft flow in Claude
- Concurrent `submit_draft` test
- Rate-limit burst test
- Stale-draft alarm test with a shortened alarm interval in test config

## Deliverables

- `UserState` Durable Object and migration/config
- Draft and submission tools
- Rate-limit tests
- `NOTES.md` section on DO naming, alarms, and limits

## Blocked by

`issues/007-multi-tenancy.md`

## User stories addressed

- Stockroom step 11 — Per-User State with Durable Objects
