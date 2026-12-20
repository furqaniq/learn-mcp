# 016 — Security Hardening

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-16-security-hardening/README.md`](../step-16-security-hardening/README.md).

**Milestone:** 5 — Production · **Type:** HITL · **Estimate:** 8–10 hrs
**Labels:** `milestone-5`, `advanced`, `security`
**App path:** `step-16-security-hardening/`
**Maps to:** `step-16-security-hardening` (course step 16)

## User story

As a company admin, I can trust that a malicious imported product name, a stolen token, or a wrong-role user cannot read another company's data or trigger destructive actions.

## What to build

Harden the server and document the reasoning in `step-16-security-hardening/SECURITY.md`.

### Threat model

Cover at least: tenant escape, role escalation, prompt injection through imported customer/product names, supplier terms, and order notes; token audience confusion; replay; oversized or malformed CSV/input; secret leakage in logs/tool results; and abuse of billing/usage limits.

### Controls

- A least-privilege matrix per tool and role (`member`, `manager`, `admin`), enforced server-side.
- Prompt-injection defenses: delimit untrusted text, never treat it as instructions, allowlist tool actions, validate model-produced structured output, and never let imported text choose a tool or write path.
- Secrets only through `wrangler secret` / `.dev.vars`; `.dev.vars.example` committed; no secrets or full customer PII in logs.
- `audit_log` table (`company_id`, `user_id`, `action`, `entity`, `entity_id`, `metadata`, `created_at`) for sensitive actions such as order deletion, member changes, exports, and plan changes.
- Elicitation confirmation before destructive actions (delete order, remove member, change plan).
- Input limits (size, row count, string length) and parameterized SQL everywhere.

## Acceptance criteria

- [ ] `SECURITY.md` lists each risk, its fix, and the test that proves the fix.
- [ ] A token for another audience or issuer is refused.
- [ ] A user cannot reach another company's data through any tool, including guessed IDs and bulk operations.
- [ ] An injected instruction in an imported customer/product name cannot cause a write or change tool behavior.
- [ ] Oversized and malformed inputs are rejected before reaching the database or model.
- [ ] Secrets never appear in logs, traces, tool results, or committed files.
- [ ] Sensitive actions produce an audit record scoped to the company.
- [ ] The security test suite passes in CI.

## Verification

- Run the adversarial fixtures: cross-tenant, wrong role, injected product name, oversized CSV, replayed token
- Inspect logs and traces for leaked secrets/PII
- Human review of the threat model and role matrix (HITL)

## Deliverables

- `step-16-security-hardening/SECURITY.md`
- Audit log migration and writer
- Role matrix and injection fixtures
- Security test suite

## Blocked by

`issues/004-auth-companies-roles.md`, `issues/006-production-data-tools.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- Stockroom step 16 — Security Hardening
