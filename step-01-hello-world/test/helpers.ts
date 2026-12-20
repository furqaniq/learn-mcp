import { exports } from "cloudflare:workers";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

/**
 * Open an MCP client against the Worker's `/mcp` endpoint.
 *
 * `exports.default.fetch` calls the Worker directly, so set a Host header the
 * way a public request would; the handler validates Host.
 */
export async function connect(): Promise<{ client: Client; close: () => Promise<void> }> {
  const client = new Client({ name: "learn-mcp-step-01-test", version: "0.1.0" });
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
