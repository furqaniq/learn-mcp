# 022 — Commercial Proposal

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 22)

**Milestone:** 6 — A product · **Type:** HITL · **Estimate:** 4–6 hrs
**Labels:** `capstone`, `business`
**App path:** `recruiting-ats/`
**Maps to:** none — hackathon-specific deliverable; not `step-22-know-the-exam`

## User story

As a non-technical agency owner, I can read one page and decide whether this product is worth buying, without needing a demo or a sales call.

## What to build

Write a one-page commercial proposal grounded in the deployed product.

### Required sections

1. **Target customer** — a believable segment, for example a 10–30 person recruiting agency or a startup hiring team, with the pain they have today.
2. **Problem** — what hiring work costs them in time, tools, and missed candidates.
3. **Solution** — what the ATS does inside Claude/ChatGPT, with the two or three workflows that matter most.
4. **Why MCP/Claude-native** — why an in-chat, generative-UI app beats another dashboard, without overclaiming.
5. **Pricing** — plans and a concrete price (for example per active job or per seat), with what each plan includes.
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

- `recruiting-ats/PROPOSAL.md` (or `docs/commercial-proposal.md`)
- A pricing/limits table matching the implementation
- Cost-to-serve worksheet with assumptions

## Blocked by

`issues/021-capstone-integration.md`

## User stories addressed

- PRD Issue 22 — Commercial Proposal
