import { describe, expect, it } from "vitest";
import { connect } from "./helpers";

describe("greet tool", () => {
  it("returns a friendly greeting containing the person's name", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({ name: "greet", arguments: { name: "Ayesha" } });
      const payload = result.structuredContent as { greeting: string } | undefined;

      expect(result.isError).toBeFalsy();
      expect(payload?.greeting).toContain("Ayesha");
      expect(payload?.greeting).toMatch(/^Hello, Ayesha!/);
    } finally {
      await close();
    }
  });
});
