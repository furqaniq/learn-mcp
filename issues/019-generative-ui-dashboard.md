# 019 — Generative UI Dashboard

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 19)

**Milestone:** 6 — A product · **Type:** HITL · **Estimate:** 10–12 hrs
**Labels:** `milestone-6`, `advanced`, `ui`, `dashboard`
**App path:** `recruiting-ats/`
**Maps to:** `step-19-generative-ui-dashboard` (course step 19)

## User story

As an agency lead, I can ask "show me this week's hiring pipeline" and get a correct, safe dashboard composed from approved widgets and live data.

## What to build

Expand the fixed widgets into a small approved widget library and let the model compose a dashboard from user intent.

### Widget library

- Funnel chart (applications by stage).
- Candidate card (summary with link/selection).
- Interview calendar (upcoming interviews by day).
- Pipeline summary (counts, conversion rates, time-in-stage).

### Composition

- `get_hiring_dashboard` — input `{ intent: string, date_range?: { from, to }, job_id?: string }`; the server maps intent to an allowlisted composition and returns the widgets with live, tenant-scoped Neon data.
- The model may choose the arrangement, but the server validates every widget type, field, and data reference against a schema before rendering.
- No arbitrary HTML/JS, no model-supplied SQL, no cross-tenant IDs.
- Text fallback summarizes the same numbers for clients without UI.

## Acceptance criteria

- [ ] "Show me this week's hiring pipeline" renders correct counts and cards for the caller's agency.
- [ ] "Show upcoming interviews" renders the calendar for the correct date range.
- [ ] Every composed widget/field is validated server-side; an unknown widget or field is rejected safely.
- [ ] The dashboard never includes another agency's data, even with a guessed job ID.
- [ ] The text fallback matches the rendered numbers.
- [ ] Screenshots in Claude and ChatGPT show the dashboard rendering.

## Verification

- Compare rendered counts with direct SQL for a fixture agency
- Attempt an invalid composition and a foreign job ID
- Check the fallback in a client without UI support
- `npm test` — composition validation and tenant scoping

## Deliverables

- Widget library and composition tool
- Server-side composition schema/validator
- Screenshots and `NOTES.md` section on allowed compositions

## Blocked by

`issues/006-production-data-tools.md`, `issues/009-fixed-widgets.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- PRD Issue 19 — Generative UI Dashboard
