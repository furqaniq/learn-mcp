import { McpServer, ResourceNotFoundError, ResourceTemplate } from "@modelcontextprotocol/server";
import {
  CreateNoteInputSchema,
  DeleteNoteInputSchema,
  DeleteNoteOutputSchema,
  GetNoteInputSchema,
  ListNotesInputSchema,
  ListNotesOutputSchema,
  NoteSchema,
  createNote,
  deleteNote,
  excerpt,
  filterNotes,
  formatListText,
  formatNoteText,
  listAllNotes,
  listNotes,
  normalizeNoteId,
  parseSince,
  readNote,
} from "./notes.ts";
import {
  SUMMARIZE_NOTES_PROMPT,
  SummarizeNotesArgsSchema,
  buildSummarizeNotesMessages,
} from "./prompts.ts";

/** MCP server name, matching this step's Worker name. */
export const SERVER_NAME = "learn-mcp-step-03";
export const SERVER_VERSION = "0.1.0";

/** Callbacks the server uses to tell the handler when its resource list changes. */
export interface ServerNotify {
  resourcesChanged?: () => void;
}

function toolError(text: string) {
  return {
    isError: true as const,
    content: [{ type: "text" as const, text }],
  };
}

function noteUri(id: string): string {
  return `note://${id}`;
}

/**
 * Build a fresh MCP server for one request, with the request's KV binding.
 *
 * The Cloudflare handler calls this factory per request, so tool registration
 * and request data are never shared between callers. Notes live in KV
 * (`env.NOTES`), which every copy of the Worker can read.
 */
export function createServer(env: Env, notify: ServerNotify = {}): McpServer {
  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  server.registerTool(
    "list_notes",
    {
      title: "List sales notes",
      description:
        "List sales account notes, newest first, as short summaries with an ID, account, contact, excerpt, tags and updated date. Use when the user asks to show, list or find their notes, for example 'show my notes for Acme' or 'what did we write about the Q3 renewal?'. Optionally filter by account name or tag. Summaries leave out the full note text: use get_note with an ID to read a full note, create_note to add a note, and delete_note to delete one. Read-only; does not change notes.",
      inputSchema: ListNotesInputSchema,
      outputSchema: ListNotesOutputSchema,
      annotations: {
        title: "List sales notes",
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ account, tag, limit }) => {
      const notes = await listNotes(env.NOTES, { account, tag, limit });
      const output = { notes, count: notes.length };
      return {
        content: [{ type: "text", text: formatListText(notes, { account, tag, limit }) }],
        structuredContent: output,
      };
    },
  );

  server.registerTool(
    "get_note",
    {
      title: "Get a sales note",
      description:
        "Fetch one sales account note in full by its note ID, including the account, contact, full body, tags and created/updated timestamps. Use when the user asks to read or open a specific note, or after list_notes gives you an ID such as N-12. Requires an ID; if you do not know it, use list_notes first. Read-only; does not change the note. To add a note use create_note, and to remove one use delete_note.",
      inputSchema: GetNoteInputSchema,
      outputSchema: NoteSchema,
      annotations: {
        title: "Get a sales note",
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ id }) => {
      const note = await readNote(env.NOTES, id);
      if (!note) {
        return toolError(
          `No note found with ID "${normalizeNoteId(id)}". Use list_notes to find valid note IDs, then call get_note with one of them.`,
        );
      }
      return {
        content: [{ type: "text", text: formatNoteText(note) }],
        structuredContent: note,
      };
    },
  );

  server.registerTool(
    "create_note",
    {
      title: "Create a sales note",
      description:
        "Create and save a new sales account note in the notes store, returning the created note with its server-assigned ID and timestamps. Use when the user asks to add, write, log or save a note about an account, a call or a follow-up, for example 'add a note for Karachi Foods: called Sana about pricing'. Requires account and body; contact and tags are optional. This always creates a new note; to remove an existing note use delete_note.",
      inputSchema: CreateNoteInputSchema,
      outputSchema: NoteSchema,
      annotations: {
        title: "Create a sales note",
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
        openWorldHint: false,
      },
    },
    async (input) => {
      const note = await createNote(env.NOTES, input);
      notify.resourcesChanged?.();
      return {
        content: [
          {
            type: "text",
            text: `Created note ${note.id} for ${note.account}.\n\n${formatNoteText(note)}`,
          },
        ],
        structuredContent: note,
      };
    },
  );

  server.registerTool(
    "delete_note",
    {
      title: "Delete a sales note",
      description:
        "Permanently delete one sales account note by its note ID. Use only when the user explicitly asks to delete, remove or discard a specific note, for example 'delete note N-12'. Requires the note ID; if you do not know it, use list_notes first. Deleting cannot be undone, and an unknown ID returns an error. To read a note use get_note, and to add one use create_note.",
      inputSchema: DeleteNoteInputSchema,
      outputSchema: DeleteNoteOutputSchema,
      annotations: {
        title: "Delete a sales note",
        readOnlyHint: false,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ id }) => {
      const deleted = await deleteNote(env.NOTES, id);
      if (!deleted) {
        return toolError(
          `No note found with ID "${normalizeNoteId(id)}". Nothing was deleted. Use list_notes to find valid note IDs, then call delete_note with one of them.`,
        );
      }
      notify.resourcesChanged?.();
      const output = { deleted: true as const, id: normalizeNoteId(id) };
      return {
        content: [{ type: "text", text: `Deleted note ${output.id}.` }],
        structuredContent: output,
      };
    },
  );

  // One template covers every note; its list callback enumerates them for
  // resources/list, while resources/read uses the same readNote as get_note.
  server.registerResource(
    "note",
    new ResourceTemplate("note://{id}", {
      list: async () => {
        const notes = await listAllNotes(env.NOTES);
        return {
          resources: notes.map((note) => {
            const label = `${note.account} — ${excerpt(note.body)}`;
            return {
              uri: noteUri(note.id),
              name: label,
              // Hosts that display `title` would otherwise show the template's
              // generic title for every note, hiding which account each is for.
              title: label,
              description: `Sales note ${note.id} for ${note.account}. Read as JSON for the full note: id, account, contact, body, tags, created_at and updated_at.`,
              mimeType: "application/json",
            };
          }),
        };
      },
    }),
    {
      title: "Sales note",
      description:
        "A saved Stockroom sales account note as JSON (id, account, contact, body, tags, created_at, updated_at). Use the note://{id} template with a note ID, for example note://N-01.",
      mimeType: "application/json",
    },
    async (uri, variables) => {
      const rawId = Array.isArray(variables.id) ? variables.id[0] : variables.id;
      const parsed = GetNoteInputSchema.safeParse({ id: rawId ?? "" });
      if (!parsed.success) {
        throw new ResourceNotFoundError(
          uri.href,
          `Invalid note resource URI "${uri.href}". Use note://<id> with a note ID from resources/list or list_notes, for example note://N-01.`,
        );
      }

      const note = await readNote(env.NOTES, parsed.data.id);
      if (!note) {
        throw new ResourceNotFoundError(
          uri.href,
          `No note found with ID "${normalizeNoteId(parsed.data.id)}". Use resources/list or list_notes to find a valid note ID, then read note://<id>.`,
        );
      }

      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify(note, null, 2),
          },
        ],
      };
    },
  );

  server.registerPrompt(
    SUMMARIZE_NOTES_PROMPT,
    {
      title: "Summarize sales notes",
      description:
        "Prepare a short account brief from Stockroom's saved sales notes: key facts, open commitments, risks and a recommended next step, citing note IDs. Optionally filter by account, tag, or notes updated since an ISO date. Saved notes are included in the rendered prompt; use the notes tools or note:// resources for any further detail.",
      argsSchema: SummarizeNotesArgsSchema,
    },
    async (args) => {
      const sinceMs = args.since ? parseSince(args.since) : null;
      const allNotes = await listAllNotes(env.NOTES);
      const selected = filterNotes(allNotes, {
        account: args.account,
        tag: args.tag,
        sinceMs,
      });
      return buildSummarizeNotesMessages(args, selected);
    },
  );

  return server;
}
