import { beforeEach, describe, expect, it } from "vitest";
import { parseSince } from "../src/notes";
import { clearNotes, connect, putNote, type StoredNote } from "./helpers";

interface PromptMessageLike {
  role: string;
  content: { type: string; text?: string };
}

function promptText(result: { messages: PromptMessageLike[] }): string {
  return result.messages.map((message) => message.content.text ?? "").join("\n");
}

const fixtures: StoredNote[] = [
  {
    id: "N-01",
    account: "Acme Distributors",
    contact: "Ali Raza",
    body: "October note about Acme's Q3 renewal; wants a pricing sheet for 25 seats.",
    tags: ["discovery", "pricing"],
    created_at: "2026-10-02T09:15:00.000Z",
    updated_at: "2026-10-02T09:15:00.000Z",
  },
  {
    id: "N-02",
    account: "Karachi Foods",
    contact: "Sana Malik",
    body: "November note: Sana accepted the 20-seat plan and asked for the order form.",
    tags: ["q3-renewal", "pricing"],
    created_at: "2026-11-01T00:00:00.000Z",
    updated_at: "2026-11-01T00:00:00.000Z",
  },
  {
    id: "N-03",
    account: "Acme Distributors",
    contact: "Fatima Noor",
    body: "December note: legal is reviewing the two-year term.",
    tags: ["pricing", "contract"],
    created_at: "2026-11-20T12:00:00.000Z",
    updated_at: "2026-11-20T12:00:00.000Z",
  },
];

beforeEach(async () => {
  await clearNotes();
  for (const note of fixtures) await putNote(note);
});

describe("parseSince", () => {
  it("accepts ISO dates and timestamps and rejects other formats", () => {
    expect(parseSince("2026-11-01")).toBe(Date.parse("2026-11-01T00:00:00.000Z"));
    expect(parseSince("2024-02-29")).toBe(Date.parse("2024-02-29T00:00:00.000Z"));
    expect(parseSince("2026-11-20T12:00:00.000Z")).toBe(
      Date.parse("2026-11-20T12:00:00.000Z"),
    );
    expect(parseSince("2026-11-20T12:00:00+05:00")).toBe(
      Date.parse("2026-11-20T12:00:00+05:00"),
    );

    for (const invalid of [
      "",
      "   ",
      "yesterday",
      "01-11-2026",
      "2026-13-01",
      "2026-02-30",
      "2025-02-29",
      "2026-11-20T12:00:00",
      "2026-11-20 12:00",
    ]) {
      expect(parseSince(invalid), invalid).toBeNull();
    }
  });
});

describe("prompts/list", () => {
  it("lists summarize_notes with optional account, tag and since arguments", async () => {
    const { client, close } = await connect();
    try {
      const { prompts } = await client.listPrompts();
      expect(prompts.map((prompt) => prompt.name)).toEqual(["summarize_notes"]);
      const prompt = prompts[0];
      expect(prompt.title).toBe("Summarize sales notes");
      expect(prompt.description).toMatch(/account brief/i);
      expect(prompt.description).toMatch(/key facts/i);
      expect(prompt.description).toMatch(/note IDs/i);

      const args = Object.fromEntries(
        (prompt.arguments ?? []).map((argument) => [argument.name, argument]),
      );
      expect(Object.keys(args).sort()).toEqual(["account", "since", "tag"]);
      for (const name of ["account", "tag", "since"]) {
        expect(args[name].required, name).toBe(false);
        expect(args[name].description?.length ?? 0, name).toBeGreaterThan(20);
      }
      expect(args.since.description).toMatch(/ISO 8601/i);
    } finally {
      await close();
    }
  });
});

describe("prompts/get", () => {
  it("renders all notes with a brief template citing note IDs and pointing to tools/resources", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.getPrompt({ name: "summarize_notes" });
      expect(result.messages).toHaveLength(1);
      expect(result.messages[0].role).toBe("user");
      const text = promptText(result as { messages: PromptMessageLike[] });

      for (const note of fixtures) {
        expect(text).toContain(note.id);
        expect(text).toContain(note.body);
      }
      expect(text).toMatch(/Key facts/i);
      expect(text).toMatch(/Open commitments/i);
      expect(text).toMatch(/Risks/i);
      expect(text).toMatch(/Recommended next step/i);
      expect(text).toMatch(/cite.*note ID/i);
      expect(text).toMatch(/list_notes|get_note/);
      expect(text).toMatch(/note:\/\/\{id\}/);
    } finally {
      await close();
    }
  });

  it("filters by account case-insensitively and partially", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.getPrompt({
        name: "summarize_notes",
        arguments: { account: "acme" },
      });
      const text = promptText(result as { messages: PromptMessageLike[] });
      expect(text).toContain("N-01");
      expect(text).toContain("N-03");
      expect(text).not.toContain("N-02");
      expect(text).toContain('account contains "acme"');
    } finally {
      await close();
    }
  });

  it("filters by normalized tag and by since date or timestamp", async () => {
    const { client, close } = await connect();
    try {
      const byTag = await client.getPrompt({
        name: "summarize_notes",
        arguments: { tag: "#Q3 Renewal" },
      });
      const tagText = promptText(byTag as { messages: PromptMessageLike[] });
      expect(tagText).toContain("N-02");
      expect(tagText).not.toContain("N-01");
      expect(tagText).not.toContain("N-03");

      const byDate = await client.getPrompt({
        name: "summarize_notes",
        arguments: { since: "2026-11-01" },
      });
      const dateText = promptText(byDate as { messages: PromptMessageLike[] });
      // N-02 is updated exactly at the start of 2026-11-01, so it is included.
      expect(dateText).toContain("N-02");
      expect(dateText).toContain("N-03");
      expect(dateText).not.toContain("N-01");

      const byTimestamp = await client.getPrompt({
        name: "summarize_notes",
        arguments: { since: "2026-11-20T12:00:00.000Z" },
      });
      const timestampText = promptText(byTimestamp as { messages: PromptMessageLike[] });
      expect(timestampText).toContain("N-03");
      expect(timestampText).not.toContain("N-01");
      expect(timestampText).not.toContain("N-02");
    } finally {
      await close();
    }
  });

  it("combines account, tag and since filters", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.getPrompt({
        name: "summarize_notes",
        arguments: { account: "Acme", tag: "pricing", since: "2026-11-01" },
      });
      const text = promptText(result as { messages: PromptMessageLike[] });
      expect(text).toContain("N-03");
      expect(text).not.toContain("N-01");
      expect(text).not.toContain("N-02");
    } finally {
      await close();
    }
  });

  it("returns a useful message when no notes match", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.getPrompt({
        name: "summarize_notes",
        arguments: { account: "Acme", tag: "does-not-exist" },
      });
      expect(result.messages).toHaveLength(1);
      const text = promptText(result as { messages: PromptMessageLike[] });
      expect(text).toMatch(/No sales notes matched/i);
      expect(text).toContain('account contains "Acme"');
      expect(text).toContain('tag "does-not-exist"');
      expect(text).toMatch(/list_notes/);
      expect(text).toMatch(/do not invent/i);
    } finally {
      await close();
    }
  });

  it("rejects invalid prompt arguments with a clear error", async () => {
    const { client, close } = await connect();
    try {
      const invalidArgs: Array<Record<string, string>> = [
        { since: "not-a-date" },
        { since: "2026-02-30" },
        { account: "   " },
        { tag: "" },
        { account: "A".repeat(101) },
        { tag: "t".repeat(31) },
        { unknown: "x" },
      ];

      for (const args of invalidArgs) {
        await expect(
          client.getPrompt({ name: "summarize_notes", arguments: args }),
          JSON.stringify(args),
        ).rejects.toThrow(/invalid arguments|since|account|tag|unrecognized/i);
      }
    } finally {
      await close();
    }
  });

  it("rejects an unknown prompt name", async () => {
    const { client, close } = await connect();
    try {
      await expect(client.getPrompt({ name: "does_not_exist" })).rejects.toThrow(
        /Prompt does_not_exist not found/i,
      );
    } finally {
      await close();
    }
  });
});
