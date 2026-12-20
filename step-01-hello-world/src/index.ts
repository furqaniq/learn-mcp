import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server.ts";

/**
 * Created once at module scope. The handler holds no request data, and its
 * factory builds a fresh MCP server for every request.
 */
const handler = createMcpHandler(() => createServer(), {
  route: "/mcp",
  allowedOriginHostnames: ["claude.ai", "chatgpt.com", "chat.openai.com"],
});

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
