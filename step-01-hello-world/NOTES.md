# Step 01 notes: Hello World: A Minimal Remote MCP Server on Cloudflare

Live server: https://learn-mcp-step-01.furqaniq.workers.dev/mcp
Route: FDE Hackathon
Hours: in class 0 · at home 15 min · total 15 min

## What I built and how to run it

This step is the smallest useful remote MCP server for Stockroom, deployed on Cloudflare Workers as `learn-mcp-step-01`.

- **Scaffold:** the project was created with Cloudflare's CLI (`cf init`) and is configured in `cloudflare.config.ts`. It has no `wrangler.jsonc`; the Worker name is `learn-mcp-step-01` and `compatibilityDate` is `2026-12-20`.
- **Server:** `src/index.ts` creates Cloudflare's stateless `createMcpHandler` once at module scope and passes a factory that builds a new `McpServer` for every request. `src/server.ts` registers the tools with Zod 4 schemas.
- **Tools:**
  - `greet` takes a required `name` and returns a friendly greeting containing that name.
  - `get_time` takes an optional IANA `timezone` (default `UTC`) and returns the time zone, ISO timestamp and formatted local time. An unknown time zone returns a clear, recoverable tool error.
- **CORS:** the handler allows browser origins from Claude (`claude.ai`) and ChatGPT (`chatgpt.com`, `chat.openai.com`) so the connector works from both clients.

Run it locally:

```bash
cd step-01-hello-world
npm install
npm run dev      # local Worker at /mcp (cf dev)
npm run typecheck
npm test
```

Deploy it:

```bash
cd step-01-hello-world
npm run deploy   # cf deploy
```

Live endpoint: `https://learn-mcp-step-01.furqaniq.workers.dev/mcp`

## My decisions

- Used the bootcamp's current Cloudflare CLI setup (`cf`, `cloudflare.config.ts`, Vite plugin) rather than Wrangler, and named the Worker `learn-mcp-step-01` so later steps can deploy beside it.
- Kept the handler at module scope but built a fresh `McpServer` in the factory for every request, so no request data or tool registration is shared between callers.
- Added an allowlist for Claude and ChatGPT browser origins after Claude's connector rejected the server's origin.
- Made `get_time` validate the IANA time zone and return a recoverable error instead of throwing.

## Practice

Practice: to be completed by me after answering the 15 questions in `README.md` on my own

## Reflection

- What I learned: How a stateless remote MCP server works on Cloudflare Workers: one handler at module scope, a fresh `McpServer` per request, and tools described clearly for the model.
- What was hard, and how I got past it: The project started on Wrangler with the old tools, so I synced with the current bootcamp, moved the code into `step-01-hello-world/`, switched to the `cf` CLI, and named the Worker `learn-mcp-step-01`; connecting Claude also needed the CORS allowlist and the new `/mcp` URL.
- What I will learn next on my own: I will learn to design clearer tool schemas and descriptions so the model chooses the right tool reliably in Step 02.
