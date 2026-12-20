# 005 — Relational Database Design (3NF) and Read Tools

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-05-relational-databases/README.md`](../step-05-relational-databases/README.md).

**Milestone:** 2 — Multi-tenant data & retrieval · **Type:** AFK · **Estimate:** 8–10 hrs
**Labels:** `milestone-2`, `professional`, `data`
**App path:** `step-05-relational-databases/`
**Maps to:** `step-05-relational-databases` (course step 05)

## User story

As a sales analyst, I can inspect the sales schema and ask fixed business questions about customers, products, and orders, with data loaded from a flat spreadsheet into a normalized database.

## What to build

Create the Neon Postgres schema in third normal form, load a year of flat sales data into a `staging` schema, and add read-only tools over the normalized tables.

### Staging → 3NF

- `staging.sales_raw` mirrors a flat spreadsheet: one row per order line, repeating customer details and product name/category/price.
- Normalize to: `companies`, `users`, `company_members`, `customers`, `categories`, `products`, `orders`, `order_items`.
- Every business table carries `company_id` as the tenant key used by RLS in issue 006.
- Seed at least 3 companies, 30 customers, 12 categories, 60 products, and a year of orders.

### Read tools

- `describe_schema` — tables, columns, keys, and relationships.
- `answer_business_question` — one of ten named questions (monthly revenue, top products, best customers, category share, average order value, repeat rate, and similar), each a fixed parameterized query scoped to the caller's company.
- `compare_designs` — runs the same question against `staging.sales_raw` and the normalized tables and shows the anomalies the flat design causes.

## Acceptance criteria

- [ ] Migrations are idempotent and live in `step-05-relational-databases/migrations/`.
- [ ] The schema passes a 3NF review: no repeating customer/product attributes, no transitive dependencies, and every non-key column depends on its table's key.
- [ ] `describe_schema` output matches the live database.
- [ ] Each of the ten business questions returns correct results and is scoped to the caller's company.
- [ ] `compare_designs` demonstrates at least two concrete anomalies in the flat table.
- [ ] The seed script produces deterministic data for tests.
- [ ] `NOTES.md` includes an ER diagram or table explaining the design and the `company_id` tenancy choice.

## Verification

- `npm run migrate` and `npm run seed` on a clean Neon branch
- SQL joins compared with expected fixture results
- `npm test` — schema/read-tool integration tests
- Manual prompts in Claude: "Describe the database", "What was last month's revenue?"

## Deliverables

- SQL migrations, staging load, and seed script
- Read-only tool handlers
- ER diagram in `NOTES.md`
- Integration tests

## Blocked by

`issues/004-auth-companies-roles.md`

## User stories addressed

- Stockroom step 05 — Relational Database Design (3NF)
