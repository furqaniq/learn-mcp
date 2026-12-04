import { describe, expect, it } from "vitest";
import { connect } from "./helpers";

describe("get_server_info tool", () => {
  it("returns the service identity and enabled capabilities", async () => {
    const { client, close } = await connect();
    try {
      const result = await client.callTool({ name: "get_server_info", arguments: {} });

      expect(result.isError).toBeFalsy();
      expect(result.structuredContent).toEqual({
        service: "recruiting-ats",
        version: "0.1.0",
        capabilities: ["tools"],
      });
    } finally {
      await close();
    }
  });
});
