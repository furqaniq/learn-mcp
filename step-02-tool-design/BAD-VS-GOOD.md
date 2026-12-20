# Bad vs. good tool design

`src/bad-tools.ts` contains a deliberately bad version of the notes tool (`manage_notes`) for comparison only. **It is not registered by the live server**; the live server registers only the four focused tools in `src/server.ts` (`list_notes`, `get_note`, `create_note`, `delete_note`).

| | Bad: `manage_notes` | Good: four focused notes tools |
| --- | --- | --- |
| **Name** | `manage_notes` — vague; says nothing about list, read, add or delete | `list_notes`, `get_note`, `create_note`, `delete_note` — uses the user's words ("notes", "list", "get", "create", "delete") so clients that search tools for the user's words find the right one |
| **Description** | None; the model has to guess what the tool does | Each says what it does, what it returns, when to use it, and which sibling tool to use instead |
| **Input schema** | One loose object with a free-text `action`, every field optional, `tags: any`, `limit: any`; the model can send `"delete"` with a missing ID, or `"list"` with a string limit | One tight Zod schema per action: required fields, trim/min/max limits, integer `limit` 1–50 with default 20, bounded tag array, strict objects that reject extra fields such as caller-supplied `id` or timestamps |
| **Return shape** | Bare text `"Done: ..."`; no ID, no structured data | Structured content matching an output schema (summaries for list, full note for get/create, `{ deleted: true, id }` for delete) plus a short readable text summary |
| **Annotations** | None, so the host must assume the worst | Reads marked `readOnlyHint: true`; create marked non-destructive write; delete marked `destructiveHint: true` so hosts can ask for confirmation |
| **Errors** | Ambiguous: wrong action or missing field fails somewhere in the handler with nothing actionable | Unknown IDs return `isError: true` with the ID and a next step ("Use list_notes to find valid note IDs"); invalid input is rejected by the schema with a clear validation message, never an opaque crash |
| **Granularity** | One tool with four actions shares one schema and one set of annotations, so a harmless list and a destructive delete look the same to the host | One tool per action, so each has its own schema, description and safety hints |

## Why the good version gets called correctly more often

1. **The model only sees the tool listing.** A missing description and an unconstrained `action` string force the model to invent both the intent and the argument shape. With small, named tools, the choice between "list", "read", "add" and "delete" maps directly onto a tool name and description.
2. **Schemas stop bad calls before they reach the handler.** `create_note` rejects empty accounts, oversized bodies, too many tags and extra fields like `id`; `list_notes` rejects `limit: 0`, `limit: 51` or `limit: "5"`. The model gets a validation error it can correct instead of a misleading success.
3. **Annotations let the host protect the user.** `delete_note` is clearly destructive and `create_note` is clearly a write, while `list_notes` and `get_note` are read-only. A single `manage_notes` tool cannot be auto-approved for reads without also auto-approving deletes.
4. **Sibling hints disambiguate close calls.** `list_notes` says it returns summaries only and points to `get_note` for full text; `get_note` and `delete_note` point back to `list_notes` when the ID is unknown. The model rarely has to guess between two similar tools.
5. **Errors tell the model what to do next.** A missing note returns a tool error naming the ID and suggesting `list_notes`, so the conversation recovers instead of the model telling the user "the server is down".
