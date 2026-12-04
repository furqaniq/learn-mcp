# 004 — Auth: Agencies, Roles, and Sign-In

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 4)

**Milestone:** 1 — A remote MCP server · **Type:** HITL · **Estimate:** 8–10 hrs
**Labels:** `milestone-1`, `foundation`, `security`
**App path:** `recruiting-ats/`
**Maps to:** `step-04-auth` (course step 04)

## User story

As an agency owner, I can sign in, my users belong to my agency with a role, and tools refuse actions their role does not allow.

## What to build

Add Better Auth on Cloudflare D1 with the organization plugin. An **agency** is the tenant and maps to a Better Auth organization. Roles are `recruiter`, `hiring_manager`, and `admin`.

- D1 binding `AUTH_DB`; migrations for Better Auth tables and organization membership.
- First sign-in creates or joins an agency; an admin can invite members.
- A request-scoped auth helper resolves `{ userId, agencyId, role }` from the session/token and rejects unauthenticated calls.
- A role helper (`requireRole`) wraps every tool handler that needs authorization.
- Keep KV data from issue 002, but prefix keys with `agency:<agencyId>:`.
- Add `whoami` (current user, agency, role) and `list_agency_members` (admin only).

## Scope

**In:** sign-in, agency membership, roles, auth-aware tool wrapping, KV key prefixing.
**Out:** full cross-agency isolation guarantees (issue 007), database schema (issue 005).

## Acceptance criteria

- [ ] Sign-in works end to end in a browser and the session is accepted by `/mcp`.
- [ ] Unauthenticated tool calls return a structured auth error, not a crash.
- [ ] `whoami` returns the correct user, agency, and role.
- [ ] `list_agency_members` succeeds for `admin` and is refused for `recruiter` and `hiring_manager`.
- [ ] KV keys include the agency ID; a user cannot read another agency's seed data by guessing a key.
- [ ] Secrets live in `.dev.vars` / `wrangler secret`; only `.dev.vars.example` is committed.
- [ ] Tests cover anonymous, wrong-role, and correct-role calls.

## Verification

- Local sign-in flow with `wrangler dev`
- Tool calls with two users in different agencies
- `npm test` — auth guard and role matrix tests
- Review that no secret appears in logs or tool output

## Deliverables

- Better Auth configuration and D1 migrations
- Auth/role helper modules
- `whoami` and `list_agency_members` tools
- `SECURITY-NOTES.md` or a `NOTES.md` section documenting the role matrix

## Blocked by

`issues/001-minimal-remote-mcp-server.md`

## User stories addressed

- PRD Issue 4 — Auth: Sign-in, Agencies, Roles
