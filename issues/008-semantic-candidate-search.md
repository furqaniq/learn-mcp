# 008 — Semantic Search Over Candidates

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 8)

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 10–12 hrs
**Labels:** `milestone-2`, `professional`, `search`, `ai`
**App path:** `recruiting-ats/`
**Maps to:** `step-08-semantic-search-pgvector` (course step 08)

## User story

As a recruiter, I can ask "find React developers with 3+ years" and get relevant candidates from my agency only, with the matching resume evidence cited, or an honest abstention.

## What to build

Add pgvector search over candidate resumes and profiles, scoped by the tenant context.

### Data

- Enable the `vector` extension.
- Add `resume_passages` (`id`, `agency_id`, `candidate_id`, `section`, `line`, `text`, `embedding vector(1024)`) and optionally an embedding column on candidate profiles.
- Force RLS on the new tables; every row carries `agency_id`.
- Embed with Workers AI `@cf/baai/bge-m3` (1,024 dimensions) through the `AI` binding.
- `npm run embed` reads seeded resumes, chunks them by section/line, embeds, and upserts idempotently.

### Tools

- `find_candidates_by_skill` — input `{ query: string, limit?: number }`; embeds the query and returns up to 5 candidates with `name`, `skills`, `years_experience`, and citations `{ section, line, text, similarity }`.
- `index_candidate_resume` — recruiter/admin only; chunks, embeds, and stores a candidate's resume text.
- If the best similarity is below a documented threshold, return `{ abstained: true, message }` instead of a weak match.

## Acceptance criteria

- [ ] "Find React developers with 3+ years" returns relevant candidates only from the caller's agency, each with at least one citation.
- [ ] A query with no good match abstains with a message the model can relay.
- [ ] Re-indexing the same resume does not duplicate passages.
- [ ] Cross-agency vector search is impossible even if the SQL omits an agency filter.
- [ ] `evals/retrieval.json` contains 12 questions (6 per agency, 5 answerable and 1 not) with expected candidates/passages; the eval reports precision and abstention accuracy.
- [ ] The eval meets a documented threshold (for example, at least 4/5 answerable questions correct and the unanswerable one abstaining).

## Verification

- `npm run embed` on a clean branch, then run `npm run eval:retrieval`
- Manual prompts in Claude for both agencies
- Inspect citations against the source resume lines
- `npm test` — chunking, idempotent upsert, RLS

## Deliverables

- pgvector migration and embedding script
- Search/index tools
- `recruiting-ats/evals/retrieval.json` and the eval runner
- `NOTES.md` section on chunking, dimensions, and the abstention threshold

## Blocked by

`issues/007-multi-tenancy.md`

## User stories addressed

- PRD Issue 8 — Semantic Search Over Candidates
