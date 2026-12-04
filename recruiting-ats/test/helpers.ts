import { SELF } from "cloudflare:test";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

/**
 * Open an MCP client against the Worker's `/mcp` endpoint.
 *
 * `SELF` is a service binding, so it does not set a Host header the way a
 * public request would; the handler validates Host, so add one.
 */
export async function connect(): Promise<{ client: Client; close: () => Promise<void> }> {
  const client = new Client({ name: "recruiting-ats-test", version: "0.1.0" });
  const transport = new StreamableHTTPClientTransport(new URL("http://localhost/mcp"), {
    fetch: (input, init) => {
      const request = new Request(input, init);
      request.headers.set("host", "localhost");
      return SELF.fetch(request);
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
