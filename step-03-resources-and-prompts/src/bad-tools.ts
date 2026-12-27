import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

/**
 * Deliberately badly designed tool used only for the before/after comparison
 * in BAD-VS-GOOD.md. It is NOT registered by the live server.
 *
 * Compare with the four focused tools in server.ts:
 * - vague name (`manage_notes`) and no description, so tool search may miss it
 * - one loose schema for four actions, with an unconstrained `action` string
 * - no output schema, no annotations, no guidance on required arguments
 */
const manageNotesInputSchema = z.object({
  action: z.string(),
  id: z.string().optional(),
  account: z.string().optional(),
  contact: z.string().optional(),
  body: z.string().optional(),
  tags: z.any().optional(),
  limit: z.any().optional(),
});

export function registerBadNotesTool(server: McpServer): void {
  server.registerTool(
    "manage_notes",
    {
      inputSchema: manageNotesInputSchema,
    },
    async ({ action, id }) => {
      // A single handler has to guess what the caller meant for every action.
      return {
        content: [{ type: "text", text: `Done: ${action} ${id ?? ""}`.trim() }],
      };
    },
  );
}
