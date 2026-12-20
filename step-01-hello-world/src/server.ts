import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

/** MCP server name, matching this step's Worker name. */
export const SERVER_NAME = "learn-mcp-step-01";
export const SERVER_VERSION = "0.1.0";

/**
 * Build a fresh MCP server for one request.
 *
 * The Cloudflare handler calls this factory per request, so tool registration
 * and request state are never shared between callers.
 */
export function createServer(): McpServer {
  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  server.registerTool(
    "greet",
    {
      title: "Greet someone",
      description:
        "Return a friendly greeting for a person by name. Use it when the user asks you to greet or welcome someone by name. Do not use it to answer time or date questions.",
      inputSchema: z.object({
        name: z
          .string()
          .trim()
          .min(1)
          .max(100)
          .describe("The name of the person to greet, for example 'Ayesha'."),
      }),
      outputSchema: z.object({
        greeting: z.string(),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ name }) => {
      const output = {
        greeting: `Hello, ${name}! It's great to meet you.`,
      };

      return {
        content: [{ type: "text", text: output.greeting }],
        structuredContent: output,
      };
    },
  );

  server.registerTool(
    "get_time",
    {
      title: "Get the current time",
      description:
        "Return the current date and time, optionally in an IANA time zone such as 'Asia/Karachi' or 'America/New_York'. Use it for 'what time is it?' and 'what is the date?' questions; when no timezone is given it returns UTC.",
      inputSchema: z.object({
        timezone: z
          .string()
          .trim()
          .min(1)
          .max(64)
          .optional()
          .describe(
            "Optional IANA time zone name, for example 'Asia/Karachi' or 'UTC'. Omit it for UTC.",
          ),
      }),
      outputSchema: z.object({
        timezone: z.string(),
        iso: z.string(),
        formatted: z.string(),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ timezone }) => {
      const requestedTimezone = timezone ?? "UTC";
      const now = new Date();

      let formatter: Intl.DateTimeFormat;
      try {
        formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: requestedTimezone,
          dateStyle: "full",
          timeStyle: "long",
        });
      } catch {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Unknown time zone "${requestedTimezone}". Use an IANA time zone name such as "Asia/Karachi", "Europe/London" or "UTC".`,
            },
          ],
        };
      }

      const output = {
        timezone: formatter.resolvedOptions().timeZone,
        iso: now.toISOString(),
        formatted: formatter.format(now),
      };

      return {
        content: [
          {
            type: "text",
            text: `${output.formatted} (${output.iso})`,
          },
        ],
        structuredContent: output,
      };
    },
  );

  return server;
}
