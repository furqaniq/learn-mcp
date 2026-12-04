import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

const CLAUDE_ORIGIN = "https://claude.ai";

describe("CORS preflight", () => {
  it("allows Claude's browser origin to call /mcp", async () => {
    const response = await SELF.fetch(
      new Request("http://localhost/mcp", {
        method: "OPTIONS",
        headers: {
          host: "localhost",
          origin: CLAUDE_ORIGIN,
          "access-control-request-method": "POST",
          "access-control-request-headers": "content-type,mcp-protocol-version",
        },
      }),
    );

    expect([200, 204]).toContain(response.status);
    expect(response.headers.get("access-control-allow-origin")).toBeTruthy();
  });

  it("accepts a browser-origin tools/call POST", async () => {
    const response = await SELF.fetch(
      new Request("http://localhost/mcp", {
        method: "POST",
        headers: {
          host: "localhost",
          origin: CLAUDE_ORIGIN,
          "content-type": "application/json",
          accept: "application/json",
          "mcp-protocol-version": "2026-07-28",
          "mcp-method": "tools/call",
          "mcp-name": "ping",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: {
            name: "ping",
            arguments: {},
            _meta: {
              "io.modelcontextprotocol/protocolVersion": "2026-07-28",
              "io.modelcontextprotocol/clientCapabilities": {},
            },
          },
        }),
      }),
    );

    expect(response.status).toBe(200);
  });
});
