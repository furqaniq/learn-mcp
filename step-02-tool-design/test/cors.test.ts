import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const PROTOCOL_VERSION = "2026-07-28";

describe("CORS preflight", () => {
  for (const origin of ["https://claude.ai", "https://chatgpt.com"]) {
    it(`allows ${origin} to call /mcp`, async () => {
      const response = await exports.default.fetch(
        new Request("http://localhost/mcp", {
          method: "OPTIONS",
          headers: {
            host: "localhost",
            origin,
            "access-control-request-method": "POST",
            "access-control-request-headers": "content-type,mcp-protocol-version",
          },
        }),
      );

      expect([200, 204]).toContain(response.status);
      expect(response.headers.get("access-control-allow-origin")).toBeTruthy();
    });
  }

  it("accepts a browser-origin tools/call POST for list_notes", async () => {
    const response = await exports.default.fetch(
      new Request("http://localhost/mcp", {
        method: "POST",
        headers: {
          host: "localhost",
          origin: "https://claude.ai",
          "content-type": "application/json",
          accept: "application/json",
          "mcp-protocol-version": PROTOCOL_VERSION,
          "mcp-method": "tools/call",
          "mcp-name": "list_notes",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: {
            name: "list_notes",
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
    expect(response.headers.get("access-control-allow-origin")).toBeTruthy();
    const body = (await response.json()) as {
      result?: { isError?: boolean; structuredContent?: { notes: unknown[]; count: number } };
    };
    expect(body.result?.isError).toBeFalsy();
    expect(Array.isArray(body.result?.structuredContent?.notes)).toBe(true);
  });
});
