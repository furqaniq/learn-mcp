import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { connect } from "./helpers";

const PROTOCOL_VERSION = "2026-07-28";

interface CreatePayload {
  jsonrpc: string;
  id: number;
  result: {
    isError?: boolean;
    structuredContent: {
      id: string;
      account: string;
      body: string;
    };
  };
}

async function createNote(id: number, account: string, body: string): Promise<CreatePayload> {
  const response = await exports.default.fetch(
    new Request("http://localhost/mcp", {
      method: "POST",
      headers: {
        host: "localhost",
        "content-type": "application/json",
        accept: "application/json",
        "mcp-protocol-version": PROTOCOL_VERSION,
        "mcp-method": "tools/call",
        "mcp-name": "create_note",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id,
        method: "tools/call",
        params: {
          name: "create_note",
          arguments: { account, body },
          _meta: {
            "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
            "io.modelcontextprotocol/clientCapabilities": {},
          },
        },
      }),
    }),
  );

  expect(response.status).toBe(200);
  return (await response.json()) as CreatePayload;
}

describe("stateless request handling", () => {
  it("answers 20 concurrent create_note calls and stores every note in KV", async () => {
    const count = 20;
    const responses = await Promise.all(
      Array.from({ length: count }, (_, index) =>
        createNote(
          index + 1,
          `Concurrent Co ${index + 1}`,
          `Note body from caller ${index + 1}`,
        ),
      ),
    );

    const ids = new Set<string>();
    for (const [index, response] of responses.entries()) {
      expect(response.jsonrpc).toBe("2.0");
      expect(response.id).toBe(index + 1);
      expect(response.result.isError).toBeFalsy();
      const note = response.result.structuredContent;
      expect(note.account).toBe(`Concurrent Co ${index + 1}`);
      expect(note.body).toBe(`Note body from caller ${index + 1}`);
      ids.add(note.id);
    }
    expect(ids.size).toBe(count);

    const { client, close } = await connect();
    try {
      const listed = await client.callTool({
        name: "list_notes",
        arguments: { limit: 50 },
      });
      expect(listed.isError).toBeFalsy();
      const payload = listed.structuredContent as {
        notes: Array<{ account: string; id: string }>;
        count: number;
      };
      expect(payload.count).toBe(count);
      expect(payload.notes.map((note) => note.id).sort()).toEqual([...ids].sort());
      expect(new Set(payload.notes.map((note) => note.account)).size).toBe(count);
    } finally {
      await close();
    }
  });
});
