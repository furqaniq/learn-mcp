import { describe, expect, it } from "vitest";
import { connect } from "./helpers";

describe("ping tool", () => {
  it("returns ok, service and a timestamp", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({ name: "ping", arguments: {} });
      const payload = result.structuredContent as
        | { ok: boolean; service: string; time: string }
        | undefined;

      expect(result.isError).toBeFalsy();
      expect(payload).toMatchObject({
        ok: true,
        service: "recruiting-ats",
        time: expect.any(String),
      });
      expect(Number.isNaN(Date.parse(payload?.time ?? ""))).toBe(false);
    } finally {
      await close();
    }
  });
});
