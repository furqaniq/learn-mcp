# 015 — Events for Applications and Stage Changes

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 15)

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 3–4 hrs
**Labels:** `milestone-4`, `advanced`, `events`
**App path:** `recruiting-ats/`
**Maps to:** `step-15-events` (course step 15)

## User story

As a hiring manager, I can be notified when an application is created or moves stage, and I can still poll for recent events if my client does not support the Events extension.

## What to build

Emit tenant-scoped events through a Queue and expose a polling fallback.

### Events

- `application.created` — `event_id`, `application_id`, `job_id`, candidate display name, `occurred_at`.
- `application.stage_changed` — `event_id`, `application_id`, `from_stage`, `to_stage`, `occurred_at`.
- Payloads carry only the minimum personal data; no resume text, email, or phone.
- Every event has a stable ID so duplicate delivery can be ignored.

### Delivery

- Subscriptions live per agency/user in the `UserState` Durable Object.
- Writes enqueue events; a slow subscriber never blocks `create_application` or `move_application_stage`.
- `subscribe_events`, `unsubscribe_events`, and `list_recent_events` (polling fallback, bounded to the last N events) are tenant-scoped.

## Acceptance criteria

- [ ] Creating an application emits exactly one `application.created` event.
- [ ] A valid stage move emits exactly one `application.stage_changed` with the correct from/to stages.
- [ ] A repeated delivery with the same event ID is ignored by the consumer.
- [ ] Subscriptions and recent events are isolated per agency.
- [ ] The fallback returns the same events for a client without Events support.
- [ ] A failing subscriber does not fail the originating write.

## Verification

- Create and move an application, inspect queue/event log
- Deliver the same event twice and confirm one effect
- Subscribe as two agencies and verify isolation
- `npm test` — event payloads, idempotency, fallback

## Deliverables

- Event definitions and queue producer/consumer
- Subscription storage and tools
- Polling fallback
- `NOTES.md` event catalog

## Blocked by

`issues/013-hiring-pipeline-workflow.md`

## User stories addressed

- PRD Issue 15 — Events
