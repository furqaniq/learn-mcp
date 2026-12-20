# 009 — Generative UI: Fixed Widgets

## Parent PRD

[`README.md`](../README.md#your-client-stockroom) — Stockroom's client brief — and [`step-09-generative-ui-mcp-apps/README.md`](../step-09-generative-ui-mcp-apps/README.md).

**Milestone:** 3 — Screens and know-how · **Type:** HITL · **Estimate:** 5–6 hrs
**Labels:** `milestone-3`, `professional`, `ui`
**App path:** `step-09-generative-ui-mcp-apps/`
**Maps to:** `step-09-generative-ui-mcp-apps` (course step 09)

## User story

As a sales rep, when I ask for orders, a sales chart, or a new order, an interactive widget appears in the chat showing only my company's data.

## What to build

Add three MCP Apps widgets using React and `@modelcontextprotocol/ext-apps`, served by tools as UI resources.

### Widgets

- **Orders table** — the company's recent orders with customer, total, status, and date; sortable and filterable.
- **Sales chart** — revenue by month or by product for a selected range.
- **Order-entry form** — customer, product lines, quantities, and a submit action; validates before creating the order.

### Tools

- `show_orders` — optional filters; returns the orders widget.
- `show_sales_chart` — `{ group_by: "month" | "product", from, to }`; returns the chart widget.
- `open_order_form` — returns the order-entry widget prefilled with the company's customers/products.
- Submitting the form calls the existing validated `create_order` path.

Every widget must also return a readable text fallback for clients without MCP Apps support, and all data must come from the request's tenant context.

## Acceptance criteria

- [ ] All three widgets render inside Claude and ChatGPT without console errors.
- [ ] Widgets show only the caller's company data; a guessed customer/product/order ID cannot pull foreign rows.
- [ ] The order form rejects a past date, foreign customer, unknown product, and non-positive quantity with an actionable error.
- [ ] A successful form submit creates exactly one order and it appears in the table.
- [ ] Text fallback is present and readable when UI support is unavailable.
- [ ] Widget bundles are built by the project's build script and served as MCP Apps resources.

## Verification

- Manual visual check in Claude and ChatGPT (screenshots in `step-09-generative-ui-mcp-apps/ui/`)
- Create an order through the form, refresh the table, verify persistence
- Cross-company attempt from a second user
- `npm test` — tool validation and payload scoping

## Deliverables

- React widget sources and build configuration
- The three widget tools
- Screenshots of each widget in each client
- `NOTES.md` section on the UI resource flow

## Blocked by

`issues/002-sales-notes-tools-kv.md`, `issues/005-neon-sales-schema-read-tools.md`, `issues/007-multi-tenancy.md`

## User stories addressed

- Stockroom step 09 — Generative UI: Fixed Widgets
