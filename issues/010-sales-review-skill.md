# 010 — Sales Review Skill and Company Playbook

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-10-skills-over-mcp/README.md`](../step-10-skills-over-mcp/README.md).

**Milestone:** 3 — Screens and know-how · **Type:** AFK · **Estimate:** 3–4 hrs
**Labels:** `milestone-3`, `professional`, `skills`
**App path:** `step-10-skills-over-mcp/`
**Maps to:** `step-10-skills-over-mcp` (course step 10)

## User story

As a sales manager, I get a consistent monthly sales review when my client supports skills, and the same outcome through a normal tool when it does not.

## What to build

Ship two skills and a plain-tool fallback.

### Skills

- **`monthly-sales-review`** — a shared skill that guides the model through querying Neon, choosing the right widgets, and writing a summary: revenue, top products, best customers, risks, and recommended actions.
- **`company-playbook`** — built per company from its settings in Neon: sales targets, product terms, and sign-off steps. Each company sees only its own playbook.
- Register/expose both so clients that support Skills over MCP discover them.

### Admin and fallback

- `update_company_playbook` — admin only; edits the company's targets, terms, and sign-off steps.
- `run_monthly_sales_review` — a plain tool returning the same structured review for clients without skills support.
- Recruiter-equivalent role checks: `member` can run the review; `admin` can edit the playbook.

## Acceptance criteria

- [ ] The `monthly-sales-review` skill loads in a client with skills support and is discoverable without reading the source.
- [ ] The company playbook is generated from that company's settings and never leaks another company's targets or terms.
- [ ] `run_monthly_sales_review` returns the same schema as the skill's prescribed output.
- [ ] An injected instruction in a customer or product name does not change the review's behavior or cause a write.
- [ ] The fallback works in a client without skills support.
- [ ] Tests cover the schema, company scoping, and the injection case.

## Verification

- Load both skills in a supported client and run a review for a seeded company
- Call `run_monthly_sales_review` directly in a client without skills
- Run the prompt-injection fixture from issue 016's test plan
- `npm test`

## Deliverables

- Skill packages and registration
- Company playbook storage and `update_company_playbook`
- `run_monthly_sales_review` fallback
- Tests and a sample review in `NOTES.md`

## Blocked by

`issues/009-fixed-widgets.md`

## User stories addressed

- Stockroom step 10 — Skills Over MCP
