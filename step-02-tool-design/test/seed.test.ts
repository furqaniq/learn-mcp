import { describe, expect, it } from "vitest";
import seedNotes from "../seed/notes.json";
import { NoteSchema } from "../src/notes";

describe("seed data", () => {
  it("has 20 valid notes with unique IDs N-01 to N-20 and stable KV keys", () => {
    expect(Array.isArray(seedNotes)).toBe(true);
    expect(seedNotes).toHaveLength(20);

    const ids = seedNotes.map((note) => note.id);
    expect(new Set(ids).size).toBe(20);
    expect([...ids].sort()).toEqual(
      Array.from({ length: 20 }, (_, index) => `N-${String(index + 1).padStart(2, "0")}`),
    );

    for (const note of seedNotes) {
      expect(NoteSchema.safeParse(note).success, note.id).toBe(true);
      expect(note.account.trim().length, note.id).toBeGreaterThan(0);
      expect(note.contact.trim().length, note.id).toBeGreaterThan(0);
      expect(note.body.trim().length, note.id).toBeGreaterThan(0);
      expect(note.id).toMatch(/^N-\d{2}$/);
      expect(`note:${note.id}`).toMatch(/^note:N-\d{2}$/);
      expect(Number.isNaN(Date.parse(note.created_at)), note.id).toBe(false);
      expect(Number.isNaN(Date.parse(note.updated_at)), note.id).toBe(false);
      expect(Date.parse(note.updated_at), note.id).toBeGreaterThanOrEqual(Date.parse(note.created_at));
      for (const tag of note.tags) {
        expect(tag, note.id).toBe(tag.trim().toLowerCase());
        expect(tag, note.id).not.toMatch(/^#/);
      }
      expect(new Set(note.tags).size, note.id).toBe(note.tags.length);
    }
  });

  it("spreads notes across at least five accounts", () => {
    const accounts = new Set(seedNotes.map((note) => note.account));
    expect(accounts.size).toBeGreaterThanOrEqual(5);
    for (const account of ["Acme Distributors", "Karachi Foods", "Gulf Hardware"]) {
      expect(accounts.has(account)).toBe(true);
    }
  });

  it("includes note N-12 and enough Q3 renewal content", () => {
    const n12 = seedNotes.find((note) => note.id === "N-12");
    expect(n12).toBeDefined();
    expect(n12?.account).toBe("Karachi Foods");

    const q3Notes = seedNotes.filter(
      (note) =>
        note.tags.includes("q3-renewal") || /q3 renewal/i.test(note.body),
    );
    expect(q3Notes.length).toBeGreaterThanOrEqual(5);
    expect(q3Notes.map((note) => note.id)).toContain("N-12");
  });
});
