# 020 — Billing and Distribution

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-20-billing-and-distribution/README.md`](../step-20-billing-and-distribution/README.md).

**Milestone:** 6 — A product · **Type:** HITL · **Estimate:** 8–10 hrs
**Labels:** `milestone-6`, `advanced`, `billing`
**App path:** `step-20-billing-and-distribution/`
**Maps to:** `step-20-billing-and-distribution` (course step 20)

## User story

As a company admin, I can see my plan and usage, upgrade through Stripe, and hit a clear limit instead of a surprise bill.

## What to build

Add Stripe test-mode billing and server-enforced plan limits.

### Data

- `plans` — `id`, `name`, `price_monthly`, `limits` (for example, active customers, monthly orders, tool calls).
- `subscriptions` — `company_id`, `plan_id`, `stripe_customer_id`, `stripe_subscription_id`, `status`, `current_period_end`.
- `usage_counters` — per company and period, or a Durable Object counter named from the company ID.

### Billing

- Stripe Checkout link per plan; a webhook handler verifies the signature and updates the subscription idempotently.
- Test-mode only; no live keys in the repo.
- Enforce the plan limit on every relevant tool call, server-side, before the operation runs.
- `get_my_plan` — returns plan, usage, limits, and an upgrade link; a widget renders the same information and opens Stripe outside the chat.

### Distribution

- `DISTRIBUTION.md` with the Claude and ChatGPT directory checklist, listing metadata (name, description, icon, screenshots, privacy/terms URLs), and the submission steps.

## Acceptance criteria

- [ ] A test-mode Checkout completes and the webhook updates the company's plan.
- [ ] A duplicate webhook delivery does not double-apply the change.
- [ ] Exceeding a plan limit blocks the operation with a clear upgrade message; reads still work.
- [ ] Cancelling/downgrading a subscription updates access at the documented boundary.
- [ ] Usage is counted per company, not globally.
- [ ] `get_my_plan` and its widget show the same numbers.
- [ ] `DISTRIBUTION.md` is complete enough to submit to both directories.
- [ ] No Stripe secret or customer PII appears in logs or the repo.

## Verification

- Stripe CLI/test card checkout in test mode
- Replay a webhook event
- Hit each limit and confirm the error message
- Cross-company usage check
- `npm test` — webhook, limit, and tenant tests

## Deliverables

- Billing migrations and webhook handler
- Limit enforcement and `get_my_plan` + widget
- `DISTRIBUTION.md`
- Test-mode setup instructions in `NOTES.md`

## Blocked by

`issues/007-multi-tenancy.md`, `issues/018-deploy-and-client-testing.md`

## User stories addressed

- Stockroom step 20 — Billing and Distribution
