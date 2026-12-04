# 004 — Auth: Companies, Roles, and Sign-In

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-04-auth/README.md`](../step-04-auth/README.md).

**Milestone:** 1 — A remote MCP server · **Type:** HITL · **Estimate:** 8–10 hrs
**Labels:** `milestone-1`, `foundation`, `security`
**App path:** `stockroom-app/`
**Maps to:** `step-04-auth` (course step 04)

## User story

As a company owner, I can sign in, my staff belong to my company with a role, and tools refuse actions their role does not allow.

## What to build

Add Better Auth on Cloudflare D1 with the organization plugin. A **company** is the tenant and maps to a Better Auth organization.

- D1 binding `AUTH_DB`; migrations for Better Auth tables and organization membership.
- Roles: `member` (the default staff role) and `admin`; the `manager` role is introduced when purchase approvals arrive in the capstone.
- First sign-in creates or joins a company; an admin can invite members.
- A request-scoped auth helper resolves `{ userId, companyId, role }` from the session/token and rejects unauthenticated calls.
- A role helper (`requireRole`) wraps every tool handler that needs authorization.
- Keep notes in KV, but prefix keys with `company:<companyId>:`.
- Add `whoami` (current user, company, role) and `list_company_members` (admin only).

## Scope

**In:** sign-in, company membership, roles, auth-aware tool wrapping, company-prefixed KV keys.
**Out:** full cross-company isolation guarantees (issue 007), sales schema (issue 005).

## Acceptance criteria

- [ ] Sign-in works end to end in a browser and the session is accepted by `/mcp`.
- [ ] Unauthenticated tool calls return a structured auth error, not a crash.
- [ ] `whoami` returns the correct user, company, and role.
- [ ] `list_company_members` succeeds for `admin` and is refused for `member`.
- [ ] KV keys include the company ID; a user cannot read another company's notes by guessing a key.
- [ ] Secrets live in `.dev.vars` / `wrangler secret`; only `.dev.vars.example` is committed.
- [ ] Tests cover anonymous, wrong-role, and correct-role calls.

## Verification

- Local sign-in flow with `wrangler dev`
- Tool calls with two users in different companies
- `npm test` — auth guard and role matrix tests
- Review that no secret appears in logs or tool output

## Deliverables

- Better Auth configuration and D1 migrations
- Auth/role helper modules
- `whoami` and `list_company_members` tools
- `NOTES.md` section documenting the role matrix

## Blocked by

`issues/001-minimal-remote-mcp-server.md`

## User stories addressed

- Stockroom step 04 — Auth: Sign-in, Companies, Roles
