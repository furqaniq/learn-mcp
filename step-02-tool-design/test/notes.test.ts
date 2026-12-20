import { env } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";
import { clearNotes, connect, putNote, resultText, type StoredNote } from "./helpers";

interface NotePayload {
  id: string;
  account: string;
  contact: string;
  body: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

interface ListPayload {
  notes: Array<Omit<NotePayload, "body" | "created_at"> & { excerpt: string }>;
  count: number;
}

beforeEach(async () => {
  await clearNotes();
});

describe("create_note and get_note", () => {
  it("creates a note in KV and reads it back in full", async () => {
    const { client, close } = await connect();
    try {
      const created = await client.callTool({
        name: "create_note",
        arguments: {
          account: "  Acme Distributors  ",
          contact: "  Ali Raza  ",
          body: "  Called about the Q3 renewal; send pricing by Friday.  ",
          tags: ["Q3 Renewal", "#Pricing", "q3-renewal", "  follow up  "],
        },
      });

      expect(created.isError).toBeFalsy();
      const note = created.structuredContent as NotePayload;
      expect(note.id).toMatch(/^N-[A-Z0-9]+$/);
      expect(note.account).toBe("Acme Distributors");
      expect(note.contact).toBe("Ali Raza");
      expect(note.body).toBe("Called about the Q3 renewal; send pricing by Friday.");
      expect(note.tags).toEqual(["q3-renewal", "pricing", "follow-up"]);
      expect(Number.isNaN(Date.parse(note.created_at))).toBe(false);
      expect(note.updated_at).toBe(note.created_at);
      expect(resultText(created)).toContain(note.id);

      const stored = (await env.NOTES.get(`note:${note.id}`, "json")) as NotePayload | null;
      expect(stored).toEqual(note);

      const fetched = await client.callTool({ name: "get_note", arguments: { id: note.id } });
      expect(fetched.isError).toBeFalsy();
      expect(fetched.structuredContent).toEqual(note);
      expect(resultText(fetched)).toContain(note.body);
      expect(resultText(fetched)).toContain("Acme Distributors");

      // IDs are looked up case-insensitively.
      const lower = await client.callTool({
        name: "get_note",
        arguments: { id: note.id.toLowerCase() },
      });
      expect(lower.isError).toBeFalsy();
      expect(lower.structuredContent).toEqual(note);
    } finally {
      await close();
    }
  });

  it("makes contact and tags optional and defaults them to empty values", async () => {
    const { client, close } = await connect();
    try {
      const created = await client.callTool({
        name: "create_note",
        arguments: { account: "Karachi Foods", body: "Follow up on the Q3 renewal order." },
      });

      expect(created.isError).toBeFalsy();
      const note = created.structuredContent as NotePayload;
      expect(note.contact).toBe("");
      expect(note.tags).toEqual([]);
      expect(note.account).toBe("Karachi Foods");
    } finally {
      await close();
    }
  });

  it("returns a recoverable error for an unknown ID in get_note", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({ name: "get_note", arguments: { id: "N-999" } });
      expect(result.isError).toBe(true);
      expect(resultText(result)).toContain("N-999");
      expect(resultText(result)).toContain("No note found");
      expect(resultText(result)).toContain("list_notes");
      expect(result.structuredContent).toBeUndefined();
    } finally {
      await close();
    }
  });
});

describe("list_notes", () => {
  const fixtures: StoredNote[] = [
    {
      id: "N-01",
      account: "Acme Distributors",
      contact: "Ali Raza",
      body: "Older note about Acme's Q3 renewal and pricing.",
      tags: ["q3-renewal", "pricing"],
      created_at: "2026-10-01T09:00:00.000Z",
      updated_at: "2026-10-01T09:00:00.000Z",
    },
    {
      id: "N-02",
      account: "Karachi Foods",
      contact: "Sana Malik",
      body: "A".repeat(300),
      tags: ["q3-renewal", "follow-up"],
      created_at: "2026-11-02T09:00:00.000Z",
      updated_at: "2026-11-02T09:00:00.000Z",
    },
    {
      id: "N-03",
      account: "Acme Distributors",
      contact: "",
      body: "Newest note with a short body.\n\nSecond paragraph.",
      tags: ["Pricing", "Follow Up"],
      created_at: "2026-12-03T09:00:00.000Z",
      updated_at: "2026-12-03T09:00:00.000Z",
    },
  ];

  async function seedFixtures(): Promise<void> {
    for (const note of fixtures) await putNote(note);
  }

  it("returns summaries only, sorted newest updated_at first", async () => {
    await seedFixtures();
    const { client, close } = await connect();
    try {
      const result = await client.callTool({ name: "list_notes", arguments: {} });
      expect(result.isError).toBeFalsy();
      const payload = result.structuredContent as ListPayload;

      expect(payload.count).toBe(3);
      expect(payload.notes.map((note) => note.id)).toEqual(["N-03", "N-02", "N-01"]);
      for (const summary of payload.notes) {
        expect(Object.keys(summary).sort()).toEqual([
          "account",
          "contact",
          "excerpt",
          "id",
          "tags",
          "updated_at",
        ]);
        expect(summary).not.toHaveProperty("body");
      }

      expect(payload.notes[0].tags).toEqual(["pricing", "follow-up"]);
      expect(payload.notes[0].excerpt).toBe("Newest note with a short body. Second paragraph.");
      expect(payload.notes[1].excerpt.length).toBeLessThanOrEqual(120);
      expect(payload.notes[1].excerpt.endsWith("…")).toBe(true);
      expect(resultText(result)).toContain("N-03");
      expect(resultText(result)).toContain("N-02");
      expect(resultText(result)).not.toContain("A".repeat(200));
    } finally {
      await close();
    }
  });

  it("filters by account case-insensitively and by partial name", async () => {
    await seedFixtures();
    const { client, close } = await connect();
    try {
      const acme = await client.callTool({
        name: "list_notes",
        arguments: { account: "acme" },
      });
      const acmePayload = acme.structuredContent as ListPayload;
      expect(acmePayload.notes.map((note) => note.id)).toEqual(["N-03", "N-01"]);
      expect(acmePayload.count).toBe(2);

      const karachi = await client.callTool({
        name: "list_notes",
        arguments: { account: "KARACHI" },
      });
      expect((karachi.structuredContent as ListPayload).notes.map((note) => note.id)).toEqual([
        "N-02",
      ]);
    } finally {
      await close();
    }
  });

  it("filters by normalized case-insensitive tag and combines filters with limit", async () => {
    await seedFixtures();
    const { client, close } = await connect();
    try {
      const q3 = await client.callTool({
        name: "list_notes",
        arguments: { tag: "Q3 Renewal" },
      });
      expect((q3.structuredContent as ListPayload).notes.map((note) => note.id)).toEqual([
        "N-02",
        "N-01",
      ]);

      const pricing = await client.callTool({
        name: "list_notes",
        arguments: { tag: "#PRICING" },
      });
      expect((pricing.structuredContent as ListPayload).notes.map((note) => note.id)).toEqual([
        "N-03",
        "N-01",
      ]);

      const limited = await client.callTool({
        name: "list_notes",
        arguments: { tag: "pricing", limit: 1 },
      });
      expect((limited.structuredContent as ListPayload).notes.map((note) => note.id)).toEqual([
        "N-03",
      ]);

      const combined = await client.callTool({
        name: "list_notes",
        arguments: { account: "Acme", tag: "q3-renewal" },
      });
      expect((combined.structuredContent as ListPayload).notes.map((note) => note.id)).toEqual([
        "N-01",
      ]);

      const none = await client.callTool({
        name: "list_notes",
        arguments: { account: "Acme", tag: "does-not-exist" },
      });
      expect(none.isError).toBeFalsy();
      expect(none.structuredContent).toEqual({ notes: [], count: 0 });
      expect(resultText(none)).toContain("No notes matched");
    } finally {
      await close();
    }
  });

  it("respects limit and caps it at 50", async () => {
    for (let index = 1; index <= 25; index++) {
      await putNote({
        id: `N-${String(index).padStart(2, "0")}`,
        account: "Bulk Account",
        contact: "",
        body: `Note number ${index}`,
        tags: ["bulk"],
        created_at: `2026-11-${String(index).padStart(2, "0")}T09:00:00.000Z`,
        updated_at: `2026-11-${String(index).padStart(2, "0")}T09:00:00.000Z`,
      });
    }
    const { client, close } = await connect();
    try {
      const defaults = await client.callTool({ name: "list_notes", arguments: {} });
      expect((defaults.structuredContent as ListPayload).notes).toHaveLength(20);

      const five = await client.callTool({ name: "list_notes", arguments: { limit: 5 } });
      const payload = five.structuredContent as ListPayload;
      expect(payload.notes).toHaveLength(5);
      expect(payload.notes[0].id).toBe("N-25");

      const fifty = await client.callTool({ name: "list_notes", arguments: { limit: 50 } });
      expect((fifty.structuredContent as ListPayload).notes).toHaveLength(25);
    } finally {
      await close();
    }
  });
});

describe("delete_note", () => {
  it("deletes an existing note and later get_note fails", async () => {
    const { client, close } = await connect();
    try {
      const created = await client.callTool({
        name: "create_note",
        arguments: { account: "Acme Distributors", body: "Draft note to delete.", tags: ["draft"] },
      });
      const note = created.structuredContent as NotePayload;

      const deleted = await client.callTool({ name: "delete_note", arguments: { id: note.id } });
      expect(deleted.isError).toBeFalsy();
      expect(deleted.structuredContent).toEqual({ deleted: true, id: note.id });
      expect(resultText(deleted)).toContain(note.id);
      expect(await env.NOTES.get(`note:${note.id}`)).toBeNull();

      const getAfter = await client.callTool({ name: "get_note", arguments: { id: note.id } });
      expect(getAfter.isError).toBe(true);
      expect(resultText(getAfter)).toContain("No note found");
      expect(resultText(getAfter)).toContain("list_notes");

      const listAfter = await client.callTool({ name: "list_notes", arguments: {} });
      expect(listAfter.structuredContent).toEqual({ notes: [], count: 0 });
    } finally {
      await close();
    }
  });

  it("returns an actionable error for an unknown ID", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({ name: "delete_note", arguments: { id: "N-404" } });
      expect(result.isError).toBe(true);
      expect(resultText(result)).toContain("N-404");
      expect(resultText(result)).toContain("No note found");
      expect(resultText(result)).toContain("Nothing was deleted");
      expect(resultText(result)).toContain("list_notes");
      expect(result.structuredContent).toBeUndefined();
    } finally {
      await close();
    }
  });
});
