import { describe, expect, it } from "vitest";
import { connect } from "./helpers";

describe("get_time tool", () => {
  it("defaults to UTC when no timezone is given", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({ name: "get_time", arguments: {} });
      const payload = result.structuredContent as
        | { timezone: string; iso: string; formatted: string }
        | undefined;

      expect(result.isError).toBeFalsy();
      expect(payload?.timezone).toBe("UTC");
      expect(Number.isNaN(Date.parse(payload?.iso ?? ""))).toBe(false);
      expect(payload?.formatted).toEqual(expect.any(String));
      expect(payload?.formatted.length).toBeGreaterThan(0);
    } finally {
      await close();
    }
  });

  it("uses the requested IANA timezone", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({
        name: "get_time",
        arguments: { timezone: "Asia/Karachi" },
      });
      const payload = result.structuredContent as
        | { timezone: string; iso: string; formatted: string }
        | undefined;

      expect(result.isError).toBeFalsy();
      expect(payload?.timezone).toBe("Asia/Karachi");
      expect(Number.isNaN(Date.parse(payload?.iso ?? ""))).toBe(false);
      expect(payload?.formatted).toEqual(expect.any(String));
    } finally {
      await close();
    }
  });

  it("returns a recoverable error for an unknown timezone", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({
        name: "get_time",
        arguments: { timezone: "Mars/Olympus_Mons" },
      });
      const text = (result.content as Array<{ type: string; text?: string }>)
        .map((item) => item.text ?? "")
        .join(" ");

      expect(result.isError).toBe(true);
      expect(text).toContain("IANA time zone");
    } finally {
      await close();
    }
  });
});
