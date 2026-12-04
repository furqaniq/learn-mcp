# 011 — Per-User State with Durable Objects

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 11)

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 5–6 hrs
**Labels:** `milestone-4`, `advanced`, `state`
**App path:** `recruiting-ats/`
**Maps to:** `step-11-durable-objects` (course step 11)

## User story

As a recruiter, I can build an application over several chat turns, review it, and submit it once, without duplicate rapid submissions.

## What to build

Add a `UserState` Durable Object, one per agency + user, holding a draft application and a rate-limit counter.

### Tools

- `add_to_draft` — `{ candidate_id, job_id, source?, notes? }`; validates both records belong to the agency; merges into the draft.
- `view_draft` — returns the current draft and missing required fields.
- `clear_draft` — deletes the draft.
- `submit_draft` — validates, inserts the application transactionally, clears the draft, and returns the created application.
- Every write tool checks the rate limit first (for example, 5 submissions per minute per user) and returns a structured `rate_limited` error with `retry_after_seconds`.

### State

- DO name derived from `tenantObjectName("user-state", agencyId, userId)`.
- Draft survives across requests but not forever: an alarm clears drafts untouched for 24 hours.
- No draft content is stored in KV or module scope.

## Acceptance criteria

- [ ] A draft created in one call is visible in the next call for the same user.
- [ ] Another user in the same agency cannot see the draft; a user in another agency cannot address the DO by guessing a name.
- [ ] `submit_draft` creates exactly one application even under concurrent duplicate calls.
- [ ] The rate limit triggers at the documented threshold and does not block reads.
- [ ] The alarm clears a stale draft and logs the cleanup without exposing personal data.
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

- PRD Issue 11 — Per-User State with Durable Objects
