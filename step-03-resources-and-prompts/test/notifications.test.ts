import { env } from "cloudflare:workers";
import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import { beforeEach, describe, expect, it } from "vitest";
import { createServer } from "../src/server";
import { clearNotes } from "./helpers";

beforeEach(async () => {
  await clearNotes();
});

describe("resource list-changed notification hook", () => {
  it("calls resourcesChanged only after a successful create_note or delete_note", async () => {
    let notifications = 0;
    const server = createServer(env, {
      resourcesChanged: () => {
        notifications += 1;
      },
    });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    const client = new Client({ name: "learn-mcp-step-03-test", version: "0.1.0" });
    await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);

    try {
      const listed = await client.callTool({ name: "list_notes", arguments: {} });
      expect(listed.isError).toBeFalsy();
      expect(notifications).toBe(0);

      const created = await client.callTool({
        name: "create_note",
        arguments: { account: "Gulf Hardware", body: "Note that should notify listeners." },
      });
      expect(created.isError).toBeFalsy();
      const note = created.structuredContent as { id: string };
      expect(notifications).toBe(1);

      const fetched = await client.callTool({ name: "get_note", arguments: { id: note.id } });
      expect(fetched.isError).toBeFalsy();
      expect(notifications).toBe(1);

      const missingDelete = await client.callTool({
        name: "delete_note",
        arguments: { id: "N-404" },
      });
      expect(missingDelete.isError).toBe(true);
      expect(notifications).toBe(1);

      const deleted = await client.callTool({ name: "delete_note", arguments: { id: note.id } });
      expect(deleted.isError).toBeFalsy();
      expect(notifications).toBe(2);
    } finally {
      await client.close();
      await server.close();
    }
  });
});
