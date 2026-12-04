import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

/** Public service identity, reused by the tools and by server discovery. */
export const SERVICE_NAME = "recruiting-ats";
export const SERVER_VERSION = "0.1.0";

/** Capabilities this Worker currently exposes to MCP clients. */
export const SERVER_CAPABILITIES = ["tools"] as const;

/**
 * Build a fresh MCP server for one request.
 *
 * Every request gets its own instance: the Cloudflare handler calls this
 * factory per request, so no tool registration or request data is ever shared
 * between callers.
 */
export function createServer(): McpServer {
  const server = new McpServer({
    name: SERVICE_NAME,
    version: SERVER_VERSION,
  });

  server.registerTool(
    "ping",
    {
      title: "Ping",
      description:
        "Check that the recruiting-ats MCP server is reachable. Returns ok, the service name and the current UTC time. Use it to verify connectivity before calling any recruiting tool.",
      inputSchema: z.object({}),
      outputSchema: z.object({
        ok: z.literal(true),
        service: z.literal(SERVICE_NAME),
        time: z.string(),
      }),
      annotations: { readOnlyHint: true },
    },
    async () => {
      const output = {
        ok: true as const,
        service: SERVICE_NAME,
        time: new Date().toISOString(),
      };

      return {
        content: [{ type: "text", text: JSON.stringify(output) }],
        structuredContent: output,
      };
    },
  );

  server.registerTool(
    "get_server_info",
    {
      title: "Get server info",
      description:
        "Describe this recruiting-ats MCP server: its service name, version and the capabilities it currently exposes. Use it to confirm which ATS features are available before starting a recruiting workflow.",
      inputSchema: z.object({}),
      outputSchema: z.object({
        service: z.literal(SERVICE_NAME),
        version: z.string(),
        capabilities: z.array(z.string()),
      }),
      annotations: { readOnlyHint: true },
    },
    async () => {
      const output = {
        service: SERVICE_NAME,
        version: SERVER_VERSION,
        capabilities: [...SERVER_CAPABILITIES],
      };

      return {
        content: [{ type: "text", text: JSON.stringify(output) }],
        structuredContent: output,
      };
    },
  );

  return server;
}
