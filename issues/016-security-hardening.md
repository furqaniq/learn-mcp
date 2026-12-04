# 016 — Security Hardening

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 16)

**Milestone:** 5 — Production · **Type:** HITL · **Estimate:** 8–10 hrs
**Labels:** `milestone-5`, `advanced`, `security`
**App path:** `recruiting-ats/`
**Maps to:** `step-16-security-hardening` (course step 16)
**Revisit:** after every later issue that adds a tool or data path

## User story

As an agency admin, I can trust that a malicious resume, a stolen token, or a wrong-role user cannot read another agency's data or trigger destructive actions.

## What to build

Harden the server and document the reasoning in `recruiting-ats/SECURITY.md`.

### Threat model

Cover at least: tenant escape, role escalation, prompt injection through resumes/cover letters/CSV, token audience confusion, replay, oversized or malformed input, secret leakage in logs/tool results, and abuse of billing/usage limits.

### Controls

- A least-privilege matrix per tool and role (`recruiter`, `hiring_manager`, `admin`), enforced server-side.
- Prompt-injection defenses: delimit untrusted text, never treat it as instructions, allowlist tool actions, validate model-produced structured output, and never let resume text choose a tool or write path.
- Secrets only through `wrangler secret` / `.dev.vars`; `.dev.vars.example` committed; no secrets or full PII in logs.
- `audit_log` table (`agency_id`, `user_id`, `action`, `entity`, `entity_id`, `metadata`, `created_at`) for sensitive actions such as stage moves, member changes, exports, and plan changes.
- Input limits (size, row count, string length) and parameterized SQL everywhere.

## Acceptance criteria

- [ ] `SECURITY.md` lists each risk, its fix, and the test that proves the fix.
- [ ] A token for another audience or issuer is refused.
- [ ] A user cannot reach another agency's data through any tool, including guessed IDs and bulk operations.
- [ ] An injected instruction in outsider-written text cannot cause a write or change tool behavior.
- [ ] Oversized and malformed inputs are rejected before reaching the database or model.
- [ ] Secrets never appear in logs, traces, tool results, or committed files.
- [ ] Sensitive actions produce an audit record scoped to the agency.
- [ ] The security test suite passes in CI.

## Verification

- Run the adversarial fixtures: cross-tenant, wrong role, injected resume, oversized CSV, replayed token
- Inspect logs and traces for leaked secrets/PII
- Human review of the threat model and role matrix (HITL)

## Deliverables

- `recruiting-ats/SECURITY.md`
- Audit log migration and writer
- Role matrix and injection fixtures
- Security test suite

## Blocked by

`issues/004-auth-agencies-roles.md`, `issues/006-production-data-tools.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- PRD Issue 16 — Security Hardening
