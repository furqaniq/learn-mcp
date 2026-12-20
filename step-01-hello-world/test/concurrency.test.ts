import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const PROTOCOL_VERSION = "2026-07-28";

interface GreetPayload {
  jsonrpc: string;
  id: number;
  result: {
    structuredContent: { greeting: string };
  };
}

async function greet(id: number, name: string): Promise<GreetPayload> {
  const response = await exports.default.fetch(
    new Request("http://localhost/mcp", {
      method: "POST",
      headers: {
        host: "localhost",
        "content-type": "application/json",
        accept: "application/json",
        "mcp-protocol-version": PROTOCOL_VERSION,
        "mcp-method": "tools/call",
        "mcp-name": "greet",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id,
        method: "tools/call",
        params: {
          name: "greet",
          arguments: { name },
          _meta: {
            "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
            "io.modelcontextprotocol/clientCapabilities": {},
          },
        },
      }),
    }),
  );

  expect(response.status).toBe(200);
  return (await response.json()) as GreetPayload;
}

describe("stateless request handling", () => {
  it("answers 20 concurrent greet calls with each caller's own name", async () => {
    const names = Array.from({ length: 20 }, (_, index) => `Customer ${index + 1}`);

    const responses = await Promise.all(
      names.map((name, index) => greet(index + 1, name)),
    );

    expect(responses).toHaveLength(names.length);
    for (const [index, response] of responses.entries()) {
      expect(response.jsonrpc).toBe("2.0");
      expect(response.id).toBe(index + 1);
      expect(response.result.structuredContent.greeting).toContain(names[index]);
    }
  });
});
