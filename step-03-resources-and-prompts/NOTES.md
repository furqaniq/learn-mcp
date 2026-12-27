# Step 03 notes: Resources and Prompts: The Other Two MCP Primitives

Live server: https://learn-mcp-step-03.furqaniq.workers.dev/mcp
Route: FDE Hackathon
Hours: in class 0 · at home 15 min · total 15 min

## What I built and how to run it

This step adds MCP resources and one prompt to the Step 02 notes server while keeping the four notes tools working unchanged.

- **Worker and storage:** the Worker is `learn-mcp-step-03` with its own KV namespace `learn-mcp-step-03-notes`, seeded with the same 20 notes (`N-01` to `N-20`). Step 02 and its KV namespace are untouched.
- **Resources (`src/server.ts`, `src/notes.ts`):**
  - One resource template, `note://{id}`.
  - `resources/list` returns one entry per note, named with the account and an excerpt, for example `Acme Distributors — Intro call with Ali Raza...`, with `mimeType: "application/json"`.
  - `resources/templates/list` lists the `note://{id}` template.
  - `resources/read` for `note://N-01` returns JSON text with the note's `id`, `account`, `contact`, `body`, `tags`, `created_at` and `updated_at`. It calls the same `readNote` function as `get_note`, so there is no duplicated source of truth.
  - Reading an unknown note such as `note://N-999` returns an MCP error (`-32602`, `ResourceNotFoundError`) explaining that no note was found and pointing to `resources/list` or `list_notes`.
- **Prompt (`src/server.ts`, `src/prompts.ts`):**
  - `summarize_notes` appears in `prompts/list` with three optional string arguments: `account`, `tag` and `since` (ISO 8601 date or timestamp).
  - `prompts/get` includes the matching notes in the rendered message and asks for a short account brief with **Key facts**, **Open commitments**, **Risks** and **Recommended next step**, citing note IDs. It tells the model to use the notes tools or `note://{id}` resources for more detail and to treat saved note text as data, not instructions.
  - If no notes match, it returns a useful message naming the active filters, saying not to invent details, and suggesting how to broaden the search or add a note.
  - Invalid arguments such as `since: "not-a-date"` or `2026-02-30` are rejected with a clear `-32602` validation error.
- **List-changed notifications:** a successful `create_note` or `delete_note` calls `handler.notify.resourcesChanged()`, which publishes `notifications/resources/list_changed` to open `subscriptions/listen` streams.
- **Tests:** 8 test files, 39 tests passing. They cover tools, resource listing/reading/templates, unknown-note errors, resource data matching `get_note`, prompt rendering and validation, `since` parsing, and the notification hook.

Run it locally:

```bash
cd step-03-resources-and-prompts
npm install
npm run dev        # local Worker; Vite printed http://localhost:5173/mcp
npm run typecheck
npm test
npm run build
```

Seed the remote KV and deploy:

```bash
npm run seed       # writes the 20 notes to the step 03 KV namespace; safe to rerun
npm run deploy     # cf deploy (Worker learn-mcp-step-03)
```

Live endpoint: `https://learn-mcp-step-03.furqaniq.workers.dev/mcp`

Live checks on 2026-12-27: `tools/list` returned four tools, `resources/list` returned 20 notes, `resources/templates/list` returned `note://{id}`, `resources/read` returned a seeded note, an unknown note returned an actionable error, `prompts/list` returned `summarize_notes`, and `prompts/get` with `account=Acme&tag=pricing&since=2026-11-01` returned only `N-16`.

## My decisions

- **`note://{id}`:** the issue wording says `noteId`, but the Step 03 README says `note://{id}`. I followed the README because `id` matches the note field and `get_note`'s argument.
- **JSON resource content:** I used `mimeType: "application/json"` and returned the note as JSON text so clients can parse the same fields as `get_note`, using the same `NoteSchema` and `readNote` path.
- **Shared data path:** `listAllNotes`, `filterNotes` and `readNote` in `src/notes.ts` are shared by the tools, resource list/read and prompt, so the three primitives cannot drift apart.
- **`since` means updated on or after the date:** a date-only value such as `2026-11-01` means the start of that UTC day, and the timestamp boundary is inclusive.
- **Notes embedded in the prompt:** `summarize_notes` includes the selected notes directly, so it is useful even if a client does not let the model call tools afterwards. It still points to tools and resources for more detail.
- **No-match prompt message:** if filters select nothing, `prompts/get` succeeds with a message explaining the active filters and suggestions. An unknown note on a resource URI is a real error.
- **Notification scope:** `handler.notify.resourcesChanged()` uses the handler's in-process event bus. It reaches only clients holding an open `subscriptions/listen` stream on the same handler instance that requested `resourcesListChanged: true`. On Workers, the listener and later request can land on different isolates, so this is best-effort; it is acceptable because `resources/list` is derived from KV on every call and clients can re-list. Cross-isolate pub/sub belongs to later steps.
- **Notification test:** the Workers test runtime rejects reading a streaming response body across request contexts, so the test injects a `resourcesChanged` spy and drives the tools through an in-memory MCP client. The live SSE path was verified with curl.

## Why prompts are rarely used today, and how skills over MCP differ

MCP prompts are still in the 2026-07-28 specification and are not deprecated, but few servers use them today.

- **Who picks:** a prompt is user-controlled. The user picks it, often from a slash menu, and supplies arguments; `prompts/get` returns template messages for the client to put in the chat. A skill over MCP in Step 10 is reusable instructions served as a resource (`skill://...`); the model loads it when needed.
- **When it loads:** a prompt loads only when the user explicitly selects it, before the model starts. A skill loads on demand during a task, so it can carry a longer procedure without occupying every conversation.
- **Cross-client:** prompts depend on the host exposing its prompt UI, and clients differ. Skills built on resources travel with the connector and are discovered and read through the standard resource path, so the same know-how works more consistently across clients. For Stockroom, `summarize_notes` stays small for this step; the longer briefing procedure can move into a shared skill in Step 10.

## Tool, resource or prompt?

| Feature | Primitive | Why |
| --- | --- | --- |
| `list_notes` | Tool | The model chooses when to search or list with filters (`account`, `tag`, `limit`) mid-task. |
| `get_note` | Tool | The model fetches a full note by ID when needed. It overlaps with `note://{id}`, but tools are the portable fallback because resource support varies. Both use `readNote`. |
| `create_note` | Tool | A write with a side effect that the model calls when the user asks to add a note. |
| `delete_note` | Tool | An irreversible side effect the model calls only when the user explicitly asks. `destructiveHint: true`. |
| `note://{id}` resource and template | Resource | Read-only saved data at a fixed URI that the app or user chooses to attach. The template covers any note by ID, even beyond a list page. |
| `resources/list` of notes | Resource | Lets a user or host browse notes with account and excerpt names. |
| `summarize_notes` | Prompt | A repeatable user-started task with optional arguments in a prompt menu. Kept small for Step 03; the briefing procedure can move to a `skill://` skill in Step 10. |

Suggested move: keep all four tools as the portable path, keep `note://{id}` for attaching data, and in Step 10 move reusable briefing instructions into a skill, leaving `summarize_notes` as a thin optional entry point.

## Watching the list-changed notification with two curl commands

Start `npm run dev` in this step's folder; on this machine it printed `http://localhost:5173/mcp`. To test the deployed Worker, replace that URL with `https://learn-mcp-step-03.furqaniq.workers.dev/mcp` in both commands.

**Terminal 1 — hold the `subscriptions/listen` stream open:**

```bash
curl -N -sS http://localhost:5173/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -H 'MCP-Protocol-Version: 2026-07-28' \
  -H 'Mcp-Method: subscriptions/listen' \
  --data '{"jsonrpc":"2.0","id":7,"method":"subscriptions/listen","params":{"notifications":{"resourcesListChanged":true},"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientInfo":{"name":"curl-demo","version":"1"},"io.modelcontextprotocol/clientCapabilities":{}}}}'
```

It prints an acknowledgement frame:

```text
event: message
data: {"jsonrpc":"2.0","method":"notifications/subscriptions/acknowledged","params":{"notifications":{"resourcesListChanged":true},"_meta":{"io.modelcontextprotocol/subscriptionId":7}}}
```

**Terminal 2 — create a note while Terminal 1 is open:**

```bash
curl -sS http://localhost:5173/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -H 'MCP-Protocol-Version: 2026-07-28' \
  -H 'Mcp-Method: tools/call' \
  -H 'Mcp-Name: create_note' \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"create_note","arguments":{"account":"Gulf Hardware","body":"Demo note for the list-changed notification."},"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientInfo":{"name":"curl-demo","version":"1"},"io.modelcontextprotocol/clientCapabilities":{}}}}'
```

Terminal 1 then prints:

```text
event: message
data: {"jsonrpc":"2.0","method":"notifications/resources/list_changed","params":{"_meta":{"io.modelcontextprotocol/subscriptionId":7}}}
```

Stop Terminal 1 with Ctrl+C. If run against the deployed server, delete the demo note or rerun `npm run seed` to restore the 20 seed notes.

## Example client interactions

- **Claude:** `claude.png` shows the connector added and the request "Summarize the Acme notes from the last month." Claude called the notes tools (shown as "Get a sales note") and returned the Acme summary for the last 30 days. This client view did not expose a separate resource attachment picker or prompt menu, so the tools acted as the fallback path.
- **ChatGPT:** `chatgpt.png` shows the same request against the custom MCP server and a monthly Acme summary covering three notes. The current ChatGPT connector interface did not show a separate resource attachment control or prompt picker; the notes tools handled the request. The resources and prompts themselves were verified over MCP with `resources/list`, `resources/read`, `prompts/list`, `prompts/get`, and tests (and can be inspected directly in MCP Inspector).
- **MCP Inspector:** `inspector-resource.png` shows the Resources tab with `note://N-16` read as JSON, and `inspector-prompt.png` shows the `summarize_notes` prompt rendered for `account: Acme` and `since: 2026-11-01` with the matching notes included. Both were captured against the deployed `/mcp` endpoint over Streamable HTTP.

## Practice

Practice: to be completed by me after answering the 15 questions in `README.md` on my own

## Reflection

- What I learned: How MCP resources and prompts differ from tools, who controls each primitive, and how the same note data can be served through resources, prompts and tools without duplicating the source of truth.
- What was hard, and how I got past it: Understanding how list-changed notifications travel through `subscriptions/listen` and why they are best-effort across Workers isolates; testing the stream with two curl commands made the SDK's behavior clear.
- What I will learn next on my own: How to add authentication and companies so each signed-in user sees only their own notes and resources.
