# 021 — Capstone: Complete Client-Ready ATS

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 21)

**Milestone:** 6 — A product · **Type:** HITL · **Estimate:** 15–20 hrs
**Labels:** `milestone-6`, `advanced`, `capstone`
**App path:** `recruiting-ats/`
**Maps to:** `step-21-capstone-mcp-app` (course step 21)

## User story

As a stranger, I can sign up, onboard my agency, create a job, add candidates, run them through the pipeline, and schedule interviews without anyone helping me.

## What to build

Integrate the slices into one coherent, deployed ATS and close the gaps a real agency would notice.

### Integration

- One Worker, one deployment, one connector URL; no step-specific forks or dead tools.
- Consistent tool naming, error shapes, auth/role checks, tenant scoping, and audit logging across every handler.
- Remove temporary KV data paths and unused seed/demo tools.
- A single onboarding path: create/join agency → invite team → create first job → add candidate → apply.

### Extra features (pick at least two)

Choose features a real agency needs, for example:

- Interview feedback forms tied to an interview and interviewer.
- Offer letter generation from an approved template with agency branding.
- Candidate self-scheduling for interviews.
- EEO/compliance reporting with aggregate-only outputs.
- Referral tracking.

For each chosen extra, document the need, why a simpler alternative is insufficient, and its running cost. For each one deliberately left out, write one line explaining why.

### Final pass

- Re-run the security threat model and tenant-isolation suite against the integrated app.
- Re-run the cross-client pass from issue 018.
- Update `ARCHITECTURE.md`, `SECURITY.md`, `TENANCY.md`, and `NOTES.md` so they describe the final system.

## Acceptance criteria

- [ ] A new user can complete sign-up → agency onboarding → job creation → candidate/application → interview → stage move → offer without assistance.
- [ ] Every tool enforces auth, role, and tenant scope; no legacy path bypasses them.
- [ ] The isolation suite passes against the integrated app.
- [ ] At least two extras are implemented and documented; excluded extras have a one-line rationale.
- [ ] The app works in claude.ai, Claude Desktop, and ChatGPT for the core flows.
- [ ] `ARCHITECTURE.md` matches the deployed system and the boundary check passes.
- [ ] No secrets, demo credentials, or real personal data are committed.
- [ ] A rollback and release note exist for the capstone release.

## Verification

- The stranger test with a fresh account and fresh agency
- Full test, eval, and isolation suites
- Cross-client pass with screenshots
- Review of the final docs and cost notes

## Deliverables

- Integrated deployed app
- Two extras with documentation
- Final `CAPSTONE.md` or `NOTES.md` with architecture, extras, and costs
- Screenshots and release notes

## Blocked by

`issues/001` through `issues/020` (all prior issues)

## User stories addressed

- PRD Issue 21 — Capstone: Complete Client-Ready ATS
