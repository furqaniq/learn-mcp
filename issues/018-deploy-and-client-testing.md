# 018 — Deploy and Test Across Clients

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-18-deploy-and-test/README.md`](../step-18-deploy-and-test/README.md).

**Milestone:** 5 — Production · **Type:** HITL · **Estimate:** 4–6 hrs
**Labels:** `milestone-5`, `advanced`, `deployment`
**App path:** `step-18-deploy-and-test/`
**Maps to:** `step-18-deploy-and-test` (course step 18)

## User story

As a prospect, I can use Stockroom's sales assistant from claude.ai, Claude Desktop, and ChatGPT, and a failed release can be rolled back without losing data.

## What to build

Stand up staging and production environments and prove the core flows in all three clients.

### Environments

- Separate staging and production Wrangler environments with their own D1, KV, Hyperdrive/Neon, Durable Objects, Queues, Workflows, and secrets.
- Production on a custom domain; staging on a workers.dev subdomain.
- A CI/CD pipeline: typecheck + tests + eval smoke → deploy staging → smoke test → manual approval → deploy production.
- `RELEASE.md` with pre-deploy checks, migration order, smoke tests, and rollback steps (including database migration rollback limits).

### Cross-client pass

Run the core flows in claude.ai, Claude Desktop, and ChatGPT developer mode:

1. Sign in and confirm the company/role.
2. List, read, and create an account note.
3. Create an order and see it in the orders table.
4. Ask a sales-policy question and check the citation or abstention.
5. Run the monthly sales review or dashboard.
6. Start a sales report and check its status.

Record screenshots and any client-specific behavior differences.

## Acceptance criteria

- [ ] Staging and production are isolated; a staging write never touches production data.
- [ ] CI deploys staging automatically and production only after approval.
- [ ] All six core flows work in all three clients.
- [ ] A rollback of the Worker release is rehearsed and documented.
- [ ] No secrets are committed; production secrets are set through Wrangler.
- [ ] `RELEASE.md` is complete enough for another maintainer to deploy.
- [ ] Client screenshots are stored in `step-18-deploy-and-test/deploy/`.

## Verification

- Deploy a bad staging build, confirm the smoke test blocks promotion
- Rehearse a rollback
- Complete the cross-client checklist with screenshots

## Deliverables

- Wrangler environment configs
- CI/CD workflow
- `RELEASE.md`
- Cross-client test results and screenshots

## Blocked by

`issues/017-testing-evals-observability.md`

## User stories addressed

- Stockroom step 18 — Deploy and Test Across Clients
