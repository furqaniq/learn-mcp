import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server";

/**
 * Created once at module scope. The handler is stateless and accepts no
 * request data, so any isolate can serve any request; its factory callback
 * builds a fresh MCP server per request.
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
