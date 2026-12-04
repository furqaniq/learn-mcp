# 005 — Relational Database Design (3NF) and Read Tools

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 5)

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 8–10 hrs
**Labels:** `milestone-2`, `professional`, `data`
**App path:** `recruiting-ats/`
**Maps to:** `step-05-relational-databases` (course step 05)

## User story

As a recruiter, I can inspect the ATS schema and retrieve joined candidate, job, and application data from Neon instead of temporary KV records.

## What to build

Create the Neon Postgres schema in third normal form and replace KV reads with read-only tools.

### Tables

- `agencies` — `id`, `name`, `slug`, `tier` (`shared` | `dedicated`), `created_at`.
- `users` — auth user mirror: `id`, `email`, `name`, `created_at`, plus `agency_members` (`agency_id`, `user_id`, `role`).
- `candidates` — `id`, `agency_id`, `name`, `email`, `phone`, `headline`, `location`, `years_experience`, `resume_text`, `created_at`.
- `jobs` — `id`, `agency_id`, `title`, `department`, `location`, `employment_type`, `description`, `status`, `created_at`.
- `applications` — `id`, `agency_id`, `candidate_id`, `job_id`, `stage`, `status`, `source`, `created_at`, `updated_at`; unique `(candidate_id, job_id)`.
- `interviews` — `id`, `agency_id`, `application_id`, `scheduled_at`, `duration_minutes`, `interviewer_user_id`, `mode`, `status`, `notes`.
- `skills`, `candidate_skills`, `job_skills` — skills are not repeated as text; junction rows carry `agency_id` and any relationship attributes.

`agency_id` is present on every business table as the tenant key used by RLS in issue 006; it is not a replacement for the normalized candidate/job relationships.

### Read tools

- `describe_schema` — tables, columns, keys, and relationships.
- `get_candidate` — full candidate with skills and recent applications.
- `get_job` — job with required skills and application counts.
- `list_applications` — filters `job_id`, `stage`, `candidate_id`, with a bounded limit; joined candidate/job summaries.

Seed at least 3 agencies, 30 candidates, 12 jobs, 40 applications, 20 interviews, and a shared skills catalog via `npm run seed`.

## Acceptance criteria

- [ ] Migrations are idempotent and live in `recruiting-ats/migrations/`.
- [ ] The schema passes a 3NF review: no repeating skill strings, no transitive attributes, and every non-key column depends on its table's key.
- [ ] `describe_schema` output matches the live database.
- [ ] The read tools return correct joined data and never expose another agency's rows.
- [ ] The seed script produces deterministic data for tests.
- [ ] `NOTES.md` includes an ER diagram or table explaining the design and the `agency_id` tenancy choice.

## Verification

- `npm run migrate` and `npm run seed` on a clean Neon branch
- SQL joins compared with expected fixture results
- `npm test` — schema/read-tool integration tests
- Manual prompts in Claude: "Describe the database", "Show applications for job J-3"

## Deliverables

- SQL migrations and seed script
- Read-only tool handlers
- ER diagram in `NOTES.md`
- Integration tests

## Blocked by

`issues/004-auth-agencies-roles.md`

## User stories addressed

- PRD Issue 5 — Relational Database Design (3NF)
