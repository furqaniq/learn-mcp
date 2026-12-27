import { describe, expect, it } from "vitest";
import { connect, resultText } from "./helpers";

describe("tools/list", () => {
  it("exposes exactly the four notes tools with clear descriptions, schemas and annotations", async () => {
    const { client, close } = await connect();
    try {
      const { tools } = await client.listTools();
      const names = tools.map((tool) => tool.name).sort();
      expect(names).toEqual(["create_note", "delete_note", "get_note", "list_notes"]);

      for (const tool of tools) {
        expect(tool.description?.trim().length ?? 0).toBeGreaterThan(40);
        expect(tool.inputSchema).toMatchObject({ type: "object" });
        expect(tool.outputSchema).toMatchObject({ type: "object" });
        expect(tool.annotations?.title).toBeTruthy();
        expect(tool.annotations?.readOnlyHint).toEqual(expect.any(Boolean));
        expect(tool.annotations?.destructiveHint).toEqual(expect.any(Boolean));
        expect(tool.annotations?.idempotentHint).toEqual(expect.any(Boolean));
        expect(tool.annotations?.openWorldHint).toEqual(expect.any(Boolean));
      }

      const byName = Object.fromEntries(tools.map((tool) => [tool.name, tool]));

      expect(byName.list_notes.annotations).toMatchObject({
        readOnlyHint: true,
        destructiveHint: false,
      });
      expect(byName.get_note.annotations).toMatchObject({
        readOnlyHint: true,
        destructiveHint: false,
      });
      expect(byName.create_note.annotations).toMatchObject({
        readOnlyHint: false,
        destructiveHint: false,
      });
      expect(byName.delete_note.annotations).toMatchObject({
        readOnlyHint: false,
        destructiveHint: true,
      });

      // Names and descriptions should help the model tell the tools apart.
      expect(byName.list_notes.description).toMatch(/summaries/i);
      expect(byName.list_notes.description).toMatch(/get_note/);
      expect(byName.get_note.description).toMatch(/full/i);
      expect(byName.get_note.description).toMatch(/list_notes/);
      expect(byName.create_note.description).toMatch(/new/i);
      expect(byName.create_note.description).toMatch(/delete_note/);
      expect(byName.delete_note.description).toMatch(/delete/i);
      expect(byName.delete_note.description).toMatch(/list_notes/);
    } finally {
      await close();
    }
  });

  it("lists input schema constraints, defaults and strict objects", async () => {
    const { client, close } = await connect();
    try {
      const { tools } = await client.listTools();
      const byName = Object.fromEntries(tools.map((tool) => [tool.name, tool]));

      const createProps = byName.create_note.inputSchema.properties as Record<string, unknown>;
      expect(createProps).toHaveProperty("account");
      expect(createProps).toHaveProperty("body");
      expect(createProps).toHaveProperty("contact");
      expect(createProps).toHaveProperty("tags");
      expect(createProps).not.toHaveProperty("id");
      expect(createProps).not.toHaveProperty("created_at");
      expect(createProps).not.toHaveProperty("updated_at");
      expect(byName.create_note.inputSchema.additionalProperties).toBe(false);

      const listProps = byName.list_notes.inputSchema.properties as Record<string, unknown>;
      expect(listProps).toHaveProperty("tag");
      expect(listProps).toHaveProperty("account");
      expect(listProps.limit).toMatchObject({ type: "integer", minimum: 1, maximum: 50, default: 20 });
    } finally {
      await close();
    }
  });
});

describe("invalid input handling", () => {
  it("returns recoverable tool errors for empty or invalid create_note input", async () => {
    const { client, close } = await connect();
    try {
      const cases: Array<{ label: string; args: Record<string, unknown> }> = [
        { label: "empty account", args: { account: "   ", body: "Valid note body" } },
        { label: "empty body", args: { account: "Acme", body: "   " } },
        { label: "missing body", args: { account: "Acme" } },
        { label: "account too long", args: { account: "A".repeat(101), body: "Body" } },
        { label: "body too long", args: { account: "Acme", body: "B".repeat(4001) } },
        { label: "tags not an array", args: { account: "Acme", body: "Body", tags: "pricing" } },
        {
          label: "too many tags",
          args: { account: "Acme", body: "Body", tags: Array.from({ length: 11 }, (_, i) => `t${i}`) },
        },
        {
          label: "tag too long",
          args: { account: "Acme", body: "Body", tags: ["t".repeat(31)] },
        },
        { label: "wrong account type", args: { account: 42, body: "Body" } },
      ];

      for (const { label, args } of cases) {
        const result = await client.callTool({ name: "create_note", arguments: args });
        expect(result.isError, label).toBe(true);
        expect(resultText(result), label).toMatch(/validation|invalid|expected|required|too (big|small)|account|body|tags/i);
      }
    } finally {
      await close();
    }
  });

  it("rejects caller-supplied id and timestamps", async () => {
    const { client, close } = await connect();
    try {
      for (const extra of [
        { id: "N-99" },
        { created_at: "2026-01-01T00:00:00.000Z" },
        { updated_at: "2026-01-01T00:00:00.000Z" },
      ]) {
        const result = await client.callTool({
          name: "create_note",
          arguments: { account: "Acme", body: "Hello", ...extra },
        });
        expect(result.isError).toBe(true);
        expect(resultText(result)).toMatch(/unrecognized|invalid|validation/i);
      }
    } finally {
      await close();
    }
  });

  it("returns recoverable tool errors for invalid list_notes limits and filters", async () => {
    const { client, close } = await connect();
    try {
      for (const args of [
        { limit: 0 },
        { limit: 51 },
        { limit: 1.5 },
        { limit: -3 },
        { limit: "5" },
        { account: "" },
        { tag: "   " },
        { unknown_filter: "x" },
      ]) {
        const result = await client.callTool({ name: "list_notes", arguments: args });
        expect(result.isError, JSON.stringify(args)).toBe(true);
        expect(resultText(result), JSON.stringify(args)).toMatch(/validation|invalid|expected|unrecognized/i);
      }
    } finally {
      await close();
    }
  });

  it("returns recoverable tool errors for missing or invalid note IDs", async () => {
    const { client, close } = await connect();
    try {
      for (const tool of ["get_note", "delete_note"]) {
        for (const args of [{}, { id: "   " }, { id: 12 }, { id: "N-01", extra: true }]) {
          const result = await client.callTool({ name: tool, arguments: args });
          expect(result.isError, `${tool} ${JSON.stringify(args)}`).toBe(true);
          expect(resultText(result), `${tool} ${JSON.stringify(args)}`).toMatch(
            /validation|invalid|expected|unrecognized/i,
          );
        }
      }
    } finally {
      await close();
    }
  });
});
