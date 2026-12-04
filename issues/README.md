# Recruiting ATS — Issue Index

Source of truth: [`Recruiting ATS MCP App — Issue Tracker (22 Issues).md`](../Recruiting%20ATS%20MCP%20App%20%E2%80%94%20Issue%20Tracker%20(22%20Issues).md)

Issues 001–021 map 1:1 to `step-01`–`step-21`. Issue 022 is the hackathon commercial proposal; it does not map to `step-22`, which is exam preparation.

Work happens in `recruiting-ats/`. Every issue is a vertical slice: demoable on its own, with tests, and deployable at the end of the milestone.

| # | Issue | Step | Type | Blocked by |
|---|---|---|---|---|
| 001 | [Minimal Remote MCP Server](001-minimal-remote-mcp-server.md) | `step-01-hello-world` | HITL | — |
| 002 | [Recruiting Tools on Workers KV](002-recruiting-tools-kv.md) | `step-02-tool-design` | AFK | 001 |
| 003 | [Job Resource and Interview-Questions Prompt](003-job-resource-and-prompt.md) | `step-03-resources-and-prompts` | AFK | 002 |
| 004 | [Auth: Agencies, Roles, and Sign-In](004-auth-agencies-roles.md) | `step-04-auth` | HITL | 001 |
| 005 | [Relational Database Design (3NF) and Read Tools](005-neon-schema-read-tools.md) | `step-05-relational-databases` | AFK | 004 |
| 006 | [Production Data Tools on Neon](006-production-data-tools.md) | `step-06-neon-production` | AFK | 005 |
| 007 | [Multi-Tenancy by Design](007-multi-tenancy.md) | `step-07-multi-tenancy` | AFK | 004, 006 |
| 008 | [Semantic Search Over Candidates](008-semantic-candidate-search.md) | `step-08-semantic-search-pgvector` | AFK | 007 |
| 009 | [Generative UI: Fixed Widgets](009-fixed-widgets.md) | `step-09-generative-ui-mcp-apps` | HITL | 002, 005, 007 |
| 010 | [Resume-Screening Skill and Fallback](010-resume-screening-skill.md) | `step-10-skills-over-mcp` | AFK | 009 |
| 011 | [Per-User State with Durable Objects](011-draft-applications-durable-objects.md) | `step-11-durable-objects` | AFK | 007 |
| 012 | [Bulk Resume Import with Queues](012-bulk-resume-import-queues.md) | `step-12-queues` | AFK | 006, 007 |
| 013 | [Durable Hiring Pipeline with Workflows](013-hiring-pipeline-workflow.md) | `step-13-cloudflare-workflows` | AFK | 011, 012 |
| 014 | [Long-Running Work with the Tasks Extension](014-tasks-extension.md) | `step-14-tasks` | AFK | 013 |
| 015 | [Events for Applications and Stage Changes](015-events.md) | `step-15-events` | AFK | 013 |
| 016 | [Security Hardening](016-security-hardening.md) | `step-16-security-hardening` | HITL | 004, 006, 007 |
| 017 | [Testing, Evals, and Observability](017-testing-evals-observability.md) | `step-17-testing-and-observability` | AFK | 016 |
| 018 | [Deploy and Test Across Clients](018-deploy-and-client-testing.md) | `step-18-deploy-and-test` | HITL | 017 |
| 019 | [Generative UI Dashboard](019-generative-ui-dashboard.md) | `step-19-generative-ui-dashboard` | HITL | 006, 009, 007 |
| 020 | [Billing and Distribution](020-billing-and-distribution.md) | `step-20-billing-and-distribution` | HITL | 007, 018 |
| 021 | [Capstone: Complete Client-Ready ATS](021-capstone-integration.md) | `step-21-capstone-mcp-app` | HITL | 001–020 |
| 022 | [Commercial Proposal](022-commercial-proposal.md) | — (not step-22) | HITL | 021 |

## Conventions

- **AFK** — implementable and verifiable without human interaction.
- **HITL** — needs a human for account setup, client UI verification, security review, or business judgment.
- Start with 001. Do not skip a blocker; later slices assume the earlier contracts.
- Keep the parent tracker unchanged; update an issue file if a contract changes during implementation.
