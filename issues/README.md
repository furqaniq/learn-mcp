# Recruiting ATS — Issue Index

Source of truth: [`Recruiting ATS MCP App — Issue Tracker (22 Issues).md`](../Recruiting%20ATS%20MCP%20App%20%E2%80%94%20Issue%20Tracker%20(22%20Issues).md)

Work happens in `recruiting-ats/`. Every issue is a vertical slice: demoable on its own, with tests, and deployable at the end of the milestone.

| # | Issue | Type | Blocked by |
|---|---|---|---|
| 001 | [Minimal Remote MCP Server](001-minimal-remote-mcp-server.md) | HITL | — |
| 002 | [Recruiting Tools on Workers KV](002-recruiting-tools-kv.md) | AFK | 001 |
| 003 | [Job Resource and Interview-Questions Prompt](003-job-resource-and-prompt.md) | AFK | 002 |
| 004 | [Auth: Agencies, Roles, and Sign-In](004-auth-agencies-roles.md) | HITL | 001 |
| 005 | [Relational Database Design (3NF) and Read Tools](005-neon-schema-read-tools.md) | AFK | 004 |
| 006 | [Production Data Tools on Neon](006-production-data-tools.md) | AFK | 005 |
| 007 | [Multi-Tenancy by Design](007-multi-tenancy.md) | AFK | 004, 006 |
| 008 | [Semantic Search Over Candidates](008-semantic-candidate-search.md) | AFK | 007 |
| 009 | [Generative UI: Fixed Widgets](009-fixed-widgets.md) | HITL | 002, 005, 007 |
| 010 | [Resume-Screening Skill and Fallback](010-resume-screening-skill.md) | AFK | 009 |
| 011 | [Per-User State with Durable Objects](011-draft-applications-durable-objects.md) | AFK | 007 |
| 012 | [Bulk Resume Import with Queues](012-bulk-resume-import-queues.md) | AFK | 006, 007 |
| 013 | [Durable Hiring Pipeline with Workflows](013-hiring-pipeline-workflow.md) | AFK | 011, 012 |
| 014 | [Long-Running Work with the Tasks Extension](014-tasks-extension.md) | AFK | 013 |
| 015 | [Events for Applications and Stage Changes](015-events.md) | AFK | 013 |
| 016 | [Security Hardening](016-security-hardening.md) | HITL | 004, 006, 007 |
| 017 | [Testing, Evals, and Observability](017-testing-evals-observability.md) | AFK | 016 |
| 018 | [Deploy and Test Across Clients](018-deploy-and-client-testing.md) | HITL | 017 |
| 019 | [Generative UI Dashboard](019-generative-ui-dashboard.md) | HITL | 006, 009, 007 |
| 020 | [Billing and Distribution](020-billing-and-distribution.md) | HITL | 007, 018 |
| 021 | [Capstone: Complete Client-Ready ATS](021-capstone-integration.md) | HITL | 001–020 |
| 022 | [Commercial Proposal](022-commercial-proposal.md) | HITL | 021 |

## Conventions

- **AFK** — implementable and verifiable without human interaction.
- **HITL** — needs a human for account setup, client UI verification, security review, or business judgment.
- Start with 001. Do not skip a blocker; later slices assume the earlier contracts.
- Keep the parent tracker unchanged; update an issue file if a contract changes during implementation.
