# 022 — Commercial Proposal

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) and [`step-21-capstone-mcp-app/README.md`](../step-21-capstone-mcp-app/README.md). This is the hackathon's commercial deliverable, not a course step.

**Milestone:** 6 — A product · **Type:** HITL · **Estimate:** 4–6 hrs
**Labels:** `capstone`, `business`
**App path:** `step-21-capstone-mcp-app/`
**Maps to:** none — hackathon-specific deliverable; not `step-22-know-the-exam`

## User story

As a non-technical owner of a small distributorship or retail chain, I can read one page and decide whether Stockroom's sales assistant and inventory app are worth buying, without needing a demo or a sales call.

## What to build

Write a one-page commercial proposal grounded in the deployed product.

### Required sections

1. **Target customer** — a believable segment, for example a 10–30 person distributor or a small retail chain, with the pain they have today.
2. **Problem** — what stock and sales work costs them in time, tools, and missed sales.
3. **Solution** — what Stockroom does inside Claude/ChatGPT, with the two or three workflows that matter most.
4. **Why MCP/Claude-native** — why an in-chat, generative-UI app beats another dashboard, without overclaiming.
5. **Pricing** — plans and a concrete price (for example per company or per active user), with what each plan includes.
6. **ROI case** — a simple before/after calculation a non-technical reader can follow.
7. **Cost to serve** — rough monthly Cloudflare, Neon, Workers AI, and Stripe costs at the target customer's scale, with assumptions stated.
8. **Ask / next step** — trial, pilot, or contact.

Use real numbers from the deployed app and provider pricing pages; label every estimate and its assumptions. Do not invent customer quotes, certifications, or security guarantees.

## Acceptance criteria

- [ ] The proposal is one page (or one screen) and readable without technical background.
- [ ] Pricing is specific and internally consistent with the plans implemented in issue 020.
- [ ] The ROI calculation states its assumptions and arithmetic.
- [ ] Cost-to-serve estimates name the providers, units, and assumptions.
- [ ] Every claim about the product is true of the deployed app.
- [ ] A non-technical reader can answer "would I buy this?" from the document alone.
- [ ] The file is linked from the repo README or capstone notes.

## Verification

- Ask someone outside the project to read it and explain the offer back
- Cross-check pricing and limits against `plans`, Stripe, and `get_my_plan`
- Cross-check cost assumptions against current provider pricing

## Deliverables

- `step-21-capstone-mcp-app/PROPOSAL.md` (or `docs/commercial-proposal.md`)
- A pricing/limits table matching the implementation
- Cost-to-serve worksheet with assumptions

## Blocked by

`issues/021-capstone-stockroom-inventory.md`

## User stories addressed

- Hackathon commercial proposal — Stockroom
