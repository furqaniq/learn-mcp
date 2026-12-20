import { env, exports } from "cloudflare:workers";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

/**
 * Open an MCP client against the Worker's `/mcp` endpoint.
 *
 * `exports.default.fetch` calls the Worker directly, so set a Host header the
 * way a public request would; the handler validates Host.
 */
export async function connect(): Promise<{ client: Client; close: () => Promise<void> }> {
  const client = new Client({ name: "learn-mcp-step-02-test", version: "0.1.0" });
  const transport = new StreamableHTTPClientTransport(new URL("http://localhost/mcp"), {
    fetch: (input, init) => {
      const request = new Request(input, init);
      request.headers.set("host", "localhost");
      return exports.default.fetch(request);
    },
  });

  await client.connect(transport);

  return {
    client,
    close: async () => {
      await client.close();
    },
  };
}

export interface StoredNote {
  id: string;
  account: string;
  contact: string;
  body: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

/** Remove every note under `note:` so each test starts from an empty store. */
export async function clearNotes(): Promise<void> {
  let cursor: string | undefined;
  for (;;) {
    const page = await env.NOTES.list({ prefix: "note:", cursor });
    await Promise.all(page.keys.map((key) => env.NOTES.delete(key.name)));
    if (page.list_complete) break;
    cursor = page.cursor;
  }
}

/** Write a fixture note straight into KV, as the seed script does. */
export async function putNote(note: StoredNote): Promise<void> {
  await env.NOTES.put(`note:${note.id}`, JSON.stringify(note));
}

/** Join all text content blocks of a tool result. */
export function resultText(result: { content?: unknown }): string {
  const content = (result.content ?? []) as Array<{ type?: string; text?: string }>;
  return content.map((item) => item.text ?? "").join("\n");
}
