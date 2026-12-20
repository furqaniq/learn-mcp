# 017 — Testing, Evals, and Observability

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-17-testing-and-observability/README.md`](../step-17-testing-and-observability/README.md).

**Milestone:** 5 — Production · **Type:** AFK · **Estimate:** 6–8 hrs
**Labels:** `milestone-5`, `advanced`, `testing`
**App path:** `step-17-testing-and-observability/`
**Maps to:** `step-17-testing-and-observability` (course step 17)

## User story

As a maintainer, I can change a tool and know immediately whether tests, tenant isolation, or the model's tool/screen selection broke, and I can trace a real request end to end.

## What to build

### Tests

- Unit tests for schemas, helpers, and state machines.
- Integration tests in the Workers runtime via Vitest + `@cloudflare/vitest-plugin` for tools, queues, Durable Objects, and Workflows.
- Isolation tests that reuse the two-company fixtures from issue 007.
- A documented coverage target agreed with the maintainer; do not chase a number blindly.

### Evals

- `evals/` with at least 30 prompts, each recording the expected tool(s) and widget(s) for a sales assistant.
- A runner that exercises the prompts through the Claude API's MCP connector (or a documented local equivalent) and writes a results table per client.
- Thresholds for tool-selection accuracy and abstention behavior; a failing eval fails CI.

### Observability

- Structured logs for every tool call: request ID, company ID, user ID, tool name, latency, outcome, and error code. No PII, customer notes, tokens, or secrets.
- Tracing for a sample request from HTTP ingress through tool handler to Neon.
- `ARCHITECTURE.md` describing module boundaries, plus a check/script that fails if a boundary is violated (for example, UI code importing the database layer).
- `OBSERVABILITY.md` telling an on-call maintainer where to look.

### CI

- A GitHub Actions workflow runs typecheck, tests, the architecture check, and a smoke subset of evals on every push/PR.

## Acceptance criteria

- [ ] `npm test` runs unit, integration, and isolation suites in the Workers runtime.
- [ ] CI runs typecheck, tests, architecture check, and eval smoke on every push.
- [ ] The eval table shows per-client results and enforces the documented thresholds.
- [ ] A deliberately broken tenant boundary makes the isolation suite fail.
- [ ] A deliberately broken architecture import makes the boundary check fail.
- [ ] A sample request appears in traces with tool name, latency, and outcome but no PII.
- [ ] `OBSERVABILITY.md` lets a new maintainer locate a failed request.

## Verification

- Open a draft PR and confirm CI blocks on a failing test/eval
- Break the architecture rule locally and confirm the check fails
- Follow `OBSERVABILITY.md` to find a seeded failing request

## Deliverables

- Test suites and fixtures
- `step-17-testing-and-observability/evals/` runner and results table
- `.github/workflows/ci.yml`
- `ARCHITECTURE.md`, `OBSERVABILITY.md`, boundary check script

## Blocked by

`issues/016-security-hardening.md`

## User stories addressed

- Stockroom step 17 — Testing, Evals, and Observability
