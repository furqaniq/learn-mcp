import { beforeEach, describe, expect, it } from "vitest";
import { clearNotes, connect, putNote, type StoredNote } from "./helpers";

const fixtures: StoredNote[] = [
  {
    id: "N-01",
    account: "Acme Distributors",
    contact: "Ali Raza",
    body: "Intro call about the Q3 renewal; wants a pricing sheet for 25 seats.",
    tags: ["discovery", "pricing"],
    created_at: "2026-10-02T09:15:00.000Z",
    updated_at: "2026-10-02T09:15:00.000Z",
  },
  {
    id: "N-02",
    account: "Karachi Foods",
    contact: "Sana Malik",
    body: "Demo of the sales dashboard and reorder alerts.",
    tags: ["demo"],
    created_at: "2026-10-05T11:30:00.000Z",
    updated_at: "2026-10-05T11:30:00.000Z",
  },
];

beforeEach(async () => {
  await clearNotes();
  for (const note of fixtures) await putNote(note);
});

describe("resources/templates/list", () => {
  it("publishes the note://{id} template with metadata", async () => {
    const { client, close } = await connect();
    try {
      const { resourceTemplates } = await client.listResourceTemplates();
      expect(resourceTemplates).toHaveLength(1);
      const template = resourceTemplates[0];
      expect(template.uriTemplate).toBe("note://{id}");
      expect(template.name).toBe("note");
      expect(template.title).toBe("Sales note");
      expect(template.mimeType).toBe("application/json");
      expect(template.description).toMatch(/note:\/\/\{id\}/);
      expect(template.description).toMatch(/JSON/i);
    } finally {
      await close();
    }
  });
});

describe("resources/list", () => {
  it("lists one resource per note named with account and excerpt", async () => {
    const { client, close } = await connect();
    try {
      const { resources } = await client.listResources();
      expect(resources).toHaveLength(2);
      expect(resources.map((resource) => resource.uri)).toEqual(["note://N-02", "note://N-01"]);

      for (const resource of resources) {
        expect(resource.mimeType).toBe("application/json");
        expect(resource.name.length).toBeGreaterThan(0);
        expect(resource.title).toBe(resource.name);
        expect(resource.description).toMatch(/^Sales note N-\d{2} for /);
      }

      const acme = resources.find((resource) => resource.uri === "note://N-01");
      expect(acme?.name).toContain("Acme Distributors");
      expect(acme?.name).toContain("Intro call about the Q3 renewal");
      const karachi = resources.find((resource) => resource.uri === "note://N-02");
      expect(karachi?.name).toContain("Karachi Foods");
      expect(karachi?.name).toContain("Demo of the sales dashboard");
    } finally {
      await close();
    }
  });

  it("reflects created and deleted notes without restarting the server", async () => {
    const { client, close } = await connect();
    try {
      const created = await client.callTool({
        name: "create_note",
        arguments: { account: "Gulf Hardware", body: "New note for the Dammam branch." },
      });
      expect(created.isError).toBeFalsy();
      const note = created.structuredContent as StoredNote;

      const afterCreate = await client.listResources();
      expect(afterCreate.resources.map((resource) => resource.uri)).toContain(`note://${note.id}`);
      const listed = afterCreate.resources.find((resource) => resource.uri === `note://${note.id}`);
      expect(listed?.name).toContain("Gulf Hardware");
      expect(listed?.name).toContain("New note for the Dammam branch");

      const deleted = await client.callTool({ name: "delete_note", arguments: { id: note.id } });
      expect(deleted.isError).toBeFalsy();

      const afterDelete = await client.listResources();
      expect(afterDelete.resources.map((resource) => resource.uri)).not.toContain(`note://${note.id}`);
      expect(afterDelete.resources).toHaveLength(2);
    } finally {
      await close();
    }
  });
});

describe("resources/read", () => {
  it("returns the same authoritative note data as get_note as JSON text", async () => {
    const { client, close } = await connect();
    try {
      const fromTool = await client.callTool({ name: "get_note", arguments: { id: "N-01" } });
      expect(fromTool.isError).toBeFalsy();
      const toolNote = fromTool.structuredContent as Record<string, unknown>;

      const result = await client.readResource({ uri: "note://N-01" });
      expect(result.contents).toHaveLength(1);
      const content = result.contents[0];
      expect(content.uri).toBe("note://N-01");
      expect(content.mimeType).toBe("application/json");
      expect("text" in content && typeof content.text === "string").toBe(true);
      if (!("text" in content) || typeof content.text !== "string") return;

      const resourceNote = JSON.parse(content.text) as Record<string, unknown>;
      expect(resourceNote).toEqual(toolNote);
      expect(Object.keys(resourceNote).sort()).toEqual([
        "account",
        "body",
        "contact",
        "created_at",
        "id",
        "tags",
        "updated_at",
      ]);
      expect(resourceNote).toEqual(fixtures[0]);
    } finally {
      await close();
    }
  });

  it("matches note IDs case-insensitively", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.readResource({ uri: "note://n-02" });
      const content = result.contents[0];
      expect(content.uri).toBe("note://n-02");
      if ("text" in content && typeof content.text === "string") {
        expect(JSON.parse(content.text)).toEqual(fixtures[1]);
      } else {
        throw new Error("Expected text content");
      }
    } finally {
      await close();
    }
  });

  it("returns a clear actionable MCP error for an unknown note", async () => {
    const { client, close } = await connect();
    try {
      await expect(client.readResource({ uri: "note://N-999" })).rejects.toThrow(
        /No note found with ID "N-999".*resources\/list.*list_notes/i,
      );
    } finally {
      await close();
    }
  });

  it("returns an error for a resource URI that does not match a note", async () => {
    const { client, close } = await connect();
    try {
      await expect(client.readResource({ uri: "note://N-01/extra" })).rejects.toThrow(/not found/i);
    } finally {
      await close();
    }
  });
});
