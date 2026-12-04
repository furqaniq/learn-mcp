# 003 — Job Resource and Interview-Questions Prompt

## Parent PRD

`Recruiting ATS MCP App — Issue Tracker (22 Issues).md` (Issue 3)

**Milestone:** 1 — A remote MCP server · **Type:** AFK · **Estimate:** 3–4 hrs
**Labels:** `milestone-1`, `foundation`
**App path:** `recruiting-ats/`
**Maps to:** `step-03-resources-and-prompts` (course step 03)

## User story

As a hiring manager, I can open a job posting as a resource and ask for a structured interview-question draft for that role, alongside the existing tools.

## What to build

Keep the KV tools from issue 002 and expose the same job data through MCP resources and prompts.

### Resource

- URI template `job://{jobId}`.
- `resources/list` returns one entry per open job, with the job title as the name.
- `resources/read` returns structured JSON: `id`, `title`, `department`, `location`, `employment_type`, `description`, `required_skills`, `status`.
- Reading an unknown or closed job returns a clear MCP error, not an empty document.

### Prompt

- Name: `draft_interview_questions`.
- Arguments: `job_id` (required), `focus` (optional, e.g. "system design"), `candidate_id` (optional, to tailor to a candidate).
- The prompt instructs the model to produce 8–10 questions grouped by competency, each tied to a requirement from the job, and to avoid questions that test unrelated skills.

## Acceptance criteria

- [ ] `resources/list` and `resources/read` work in the MCP Inspector and in Claude/ChatGPT where supported.
- [ ] The resource returns the same authoritative job data as `search_jobs`, with no duplicated source of truth.
- [ ] The prompt appears in the client's prompt list and renders with the job context included.
- [ ] Unknown `job_id` produces an actionable error for both resource and prompt.
- [ ] Tools continue to work unchanged.

## Verification

- MCP Inspector: list resources, read `job://<id>`, list prompts, render `draft_interview_questions`
- Claude/ChatGPT: request interview questions for a specific role
- `npm test` — resource serialization and prompt-argument validation

## Deliverables

- Resource and prompt registration in the server factory
- Tests for resource/prompt handlers
- `NOTES.md` entry with example client interactions

## Blocked by

`issues/002-recruiting-tools-kv.md`

## User stories addressed

- PRD Issue 3 — Resources and Prompts
