# 008 — Semantic Search Over Sales Policies and Products

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-08-semantic-search-pgvector/README.md`](../step-08-semantic-search-pgvector/README.md).

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 10–12 hrs
**Labels:** `milestone-2`, `professional`, `search`, `ai`
**App path:** `step-08-semantic-search-pgvector/`
**Maps to:** `step-08-semantic-search-pgvector` (course step 08)

## User story

As a sales rep, I can ask "what is our discount policy for returns?" or "find something for keeping vaccines cold" and get answers from my company's documents and catalog, with the source cited or an honest abstention.

## What to build

Add pgvector search over sales policies and product descriptions, scoped by the tenant context.

### Data

- Enable the `vector` extension.
- Add `policy_documents` (`id`, `company_id`, `name`, `version`, `created_at`) and `policy_passages` (`id`, `company_id`, `document_id`, `line`, `text`, `embedding vector(1024)`), all with forced RLS.
- Add an embedding column to `products` for descriptions.
- Embed with Workers AI `@cf/baai/bge-m3` (1,024 dimensions) through the `AI` binding.
- `npm run embed` loads sales policies for two companies (discounts, returns, credit terms), chunks them by numbered rule/line, embeds, and upserts idempotently.

### Tools

- `search_sales_policy` — embeds the query and returns up to three passages with document, line, and similarity, or `{ abstained: true, message }`.
- `find_products` — finds products by meaning from their descriptions, scoped to the company.
- `add_policy_document` — admin only; splits a new document into passages, embeds, and replaces the previous version.

## Acceptance criteria

- [ ] A policy question returns relevant passages only from the caller's company, each with document and line citations.
- [ ] A question the policies do not cover abstains with a message the model can relay.
- [ ] `find_products` returns relevant products from the company's catalog, not another company's.
- [ ] Re-indexing the same document does not duplicate passages.
- [ ] Cross-company vector search is impossible even if the SQL omits a company filter.
- [ ] `evals/retrieval.json` contains 12 questions (6 per company, 5 answerable and 1 not) with expected passages; the eval reports precision and abstention accuracy.
- [ ] The eval meets a documented threshold (for example, at least 4/5 answerable questions correct and the unanswerable one abstaining).

## Verification

- `npm run embed` on a clean branch, then run `npm run eval:retrieval`
- Manual prompts in Claude for both companies
- Inspect citations against the source policy lines
- `npm test` — chunking, idempotent upsert, RLS

## Deliverables

- pgvector migration and embedding script
- Search/index tools
- `step-08-semantic-search-pgvector/evals/retrieval.json` and the eval runner
- `NOTES.md` section on chunking, dimensions, and the abstention threshold

## Blocked by

`issues/007-multi-tenancy.md`

## User stories addressed

- Stockroom step 08 — Semantic Search Over Sales Policies and Products
