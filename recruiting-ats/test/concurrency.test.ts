import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

const PROTOCOL_VERSION = "2026-07-28";

interface PingPayload {
  jsonrpc: string;
  id: number;
  result: {
    structuredContent: { ok: boolean; service: string; time: string };
  };
}

async function ping(id: number): Promise<PingPayload> {
  const response = await SELF.fetch(
    new Request("http://localhost/mcp", {
      method: "POST",
      headers: {
        host: "localhost",
        "content-type": "application/json",
        accept: "application/json",
        "mcp-protocol-version": PROTOCOL_VERSION,
        "mcp-method": "tools/call",
        "mcp-name": "ping",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id,
        method: "tools/call",
        params: {
          name: "ping",
          arguments: {},
          _meta: {
            "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
            "io.modelcontextprotocol/clientCapabilities": {},
          },
        },
      }),
    }),
  );

  expect(response.status).toBe(200);
  return (await response.json()) as PingPayload;
}

describe("stateless request handling", () => {
  it("answers 20 concurrent ping calls with independent responses", async () => {
    const ids = Array.from({ length: 20 }, (_, index) => index + 1);

    const responses = await Promise.all(ids.map((id) => ping(id)));

    expect(responses).toHaveLength(ids.length);
    for (const [index, response] of responses.entries()) {
      expect(response.jsonrpc).toBe("2.0");
      expect(response.id).toBe(ids[index]);
      expect(response.result.structuredContent).toMatchObject({
        ok: true,
        service: "recruiting-ats",
      });
      expect(Number.isNaN(Date.parse(response.result.structuredContent.time))).toBe(false);
    }
  });
});
