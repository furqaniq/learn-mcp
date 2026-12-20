# 019 — Generative UI Dashboard

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-19-generative-ui-dashboard/README.md`](../step-19-generative-ui-dashboard/README.md).

**Milestone:** 6 — A product · **Type:** HITL · **Estimate:** 10–12 hrs
**Labels:** `milestone-6`, `advanced`, `ui`, `dashboard`
**App path:** `step-19-generative-ui-dashboard/`
**Maps to:** `step-19-generative-ui-dashboard` (course step 19)

## User story

As a sales lead, I can ask "show me this week's sales pipeline" and get a correct, safe dashboard composed from approved widgets and live data.

## What to build

Expand the fixed widgets into a small approved widget library and let the model compose a dashboard from user intent.

### Widget library

- Revenue trend chart.
- Top-products table.
- Customer card (summary and recent orders).
- Order pipeline (orders by status or stage).
- KPI tiles (revenue, average order value, repeat rate).

### Composition

- `get_sales_dashboard` — input `{ intent: string, date_range?: { from, to }, customer_id?: string }`; the server maps intent to an allowlisted composition and returns the widgets with live, company-scoped Neon data.
- The model may choose the arrangement, but the server validates every widget type, field, and data reference against a schema before rendering.
- No arbitrary HTML/JS, no model-supplied SQL, no cross-company IDs.
- Text fallback summarizes the same numbers for clients without UI.

## Acceptance criteria

- [ ] "Show me this week's sales pipeline" renders correct counts and cards for the caller's company.
- [ ] "Show revenue by month" renders the chart for the correct date range.
- [ ] Every composed widget/field is validated server-side; an unknown widget or field is rejected safely.
- [ ] The dashboard never includes another company's data, even with a guessed customer ID.
- [ ] The text fallback matches the rendered numbers.
- [ ] Screenshots in Claude and ChatGPT show the dashboard rendering.

## Verification

- Compare rendered numbers with direct SQL for a fixture company
- Attempt an invalid composition and a foreign customer ID
- Check the fallback in a client without UI support
- `npm test` — composition validation and company scoping

## Deliverables

- Widget library and composition tool
- Server-side composition schema/validator
- Screenshots and `NOTES.md` section on allowed compositions

## Blocked by

`issues/006-production-data-tools.md`, `issues/009-fixed-widgets.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- Stockroom step 19 — Generative UI Dashboard
