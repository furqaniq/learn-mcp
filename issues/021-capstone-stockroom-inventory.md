# 021 — Capstone: Stockroom Inventory

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-21-capstone-mcp-app/README.md`](../step-21-capstone-mcp-app/README.md).

**Milestone:** 6 — A product · **Type:** HITL · **Estimate:** 15–20 hrs
**Labels:** `milestone-6`, `advanced`, `capstone`
**App path:** `step-21-capstone-mcp-app/`
**Maps to:** `step-21-capstone-mcp-app` (course step 21)

## User story

As a Stockroom customer's staff member, I can run the stockroom by asking Claude or ChatGPT: check stock, find a supplier, create and approve a purchase order, and see the right screen in the chat.

## What to build

Build Stockroom's second product, **Stockroom Inventory** — an AI-native inventory and purchasing app for the same small distributors and retailers. It may share the Worker and auth from the sales assistant, but it is a distinct product surface.

### Core requirements

- **Remote server, good tools:** tools for products, stock levels, suppliers, and purchase orders, with annotations and recoverable errors.
- **Sign-in, many companies:** each company has its own staff, roles (`staff`, `manager`), and data.
- **Tenant isolation everywhere:** shared tables with RLS, per-company settings, tenant-scoped keys/objects/messages/runs/events, and a cross-company test suite.
- **Business data:** products, stock movements, suppliers, and purchase orders in a 3NF schema on Neon.
- **Screens in the chat:** stock table, reorder form, purchase-order card, and KPI dashboard, chosen by the model from intent.
- **Safe against attack:** threat model, token audience checks, least-privilege tools, elicitation confirmations before destructive actions, and an injection test on supplier/order notes.
- **Proven and observable:** unit/integration tests, an eval set for tool and screen choice, structured logs and traces.
- **Production:** staging and production environments, CI/CD, and a release checklist with rollback.
- **A price:** a monthly price with the Cloudflare and Neon costs behind it, in `CLIENT.md` and `NOTES.md`.

### Extras (pick at least two)

Choose from: supplier terms/product catalog resources and a "weekly stock check" prompt; company SSO; enterprise dedicated Neon database; semantic search over supplier terms and the catalog; KV-cached supplier catalog/settings; a `weekly-reorder-review` skill with a per-company playbook; a purchase-order draft in a Durable Object; CSV import of a supplier price list or stock count; purchase-order approval Workflow with delivery confirmation; a month-end stock valuation Task; `stock.low` / `po.approved` / `delivery.received` events; self-serve Stripe plans; directory listing.

For each chosen extra, document the need, why a simpler alternative is insufficient, and its running cost. For each one deliberately left out, write one line explaining why the client does not need it.

## Acceptance criteria

- [ ] A new company can sign up, onboard staff, add products and suppliers, and run a purchase order end to end without assistance.
- [ ] All core requirements above are implemented and demoable.
- [ ] At least two extras are implemented and documented; excluded extras have a one-line rationale.
- [ ] Every tool enforces auth, role, and company scope; no legacy sales path bypasses them.
- [ ] The cross-company isolation suite passes against the integrated app.
- [ ] Stock, reorder, purchase-order, and KPI screens render in Claude and ChatGPT, with text fallbacks.
- [ ] `ARCHITECTURE.md`, `SECURITY.md`, `TENANCY.md`, `CLIENT.md`, and `NOTES.md` describe the final system.
- [ ] `npm test`, typecheck, and the eval smoke pass.
- [ ] `CLIENT.md` includes the monthly price and the Cloudflare/Neon cost estimate.

## Verification

- The stranger test with a fresh account and fresh company
- Full test, eval, and isolation suites
- Cross-client pass with screenshots
- Review the final docs, price, and cost notes

## Deliverables

- Integrated deployed Stockroom Inventory surface
- Two extras with documentation
- Final `CLIENT.md` / `NOTES.md` with architecture, extras, and costs
- Screenshots and release notes

## Blocked by

`issues/001` through `issues/020` (all prior issues)

## User stories addressed

- Stockroom step 21 — Capstone: Stockroom Inventory
