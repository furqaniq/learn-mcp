# 015 — Events for Orders and Sales Thresholds

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-15-events/README.md`](../step-15-events/README.md).

**Milestone:** 4 — State and long work · **Type:** AFK · **Estimate:** 3–4 hrs
**Labels:** `milestone-4`, `advanced`, `events`
**App path:** `step-15-events/`
**Maps to:** `step-15-events` (course step 15)

## User story

As a sales manager, I can be notified when an order is created or a sales threshold is reached, and I can still poll for recent events if my client does not support the Events extension.

## What to build

Emit tenant-scoped events through a Queue and expose a polling fallback.

### Events

- `order.created` — `event_id`, `order_id`, customer display name, total, `occurred_at`.
- `sales.threshold_reached` — `event_id`, month, total, threshold, `occurred_at`.
- Payloads carry only the minimum personal data; no full customer email, address, or order notes.
- Every event has a stable ID so duplicate delivery can be ignored.

### Delivery

- Subscriptions live per company/user in the `UserState` Durable Object.
- Writes enqueue events; a slow subscriber never blocks `create_order`.
- `subscribe_events`, `unsubscribe_events`, and `list_recent_events` (polling fallback, bounded to the last N events) are tenant-scoped.

## Acceptance criteria

- [ ] Creating an order emits exactly one `order.created` event.
- [ ] Crossing the configured monthly threshold emits exactly one `sales.threshold_reached` event for that month.
- [ ] A repeated delivery with the same event ID is ignored by the consumer.
- [ ] Subscriptions and recent events are isolated per company.
- [ ] The fallback returns the same events for a client without Events support.
- [ ] A failing subscriber does not fail the originating write.

## Verification

- Create an order and cross a threshold, inspect the queue/event log
- Deliver the same event twice and confirm one effect
- Subscribe as two companies and verify isolation
- `npm test` — event payloads, idempotency, fallback

## Deliverables

- Event definitions and queue producer/consumer
- Subscription storage and tools
- Polling fallback
- `NOTES.md` event catalog

## Blocked by

`issues/013-sales-report-workflow.md`

## User stories addressed

- Stockroom step 15 — Events
