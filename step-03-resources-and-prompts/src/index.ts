import { env } from "cloudflare:workers";
import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server.ts";

/**
 * Created once at module scope. The handler holds no request data, and its
 * factory builds a fresh MCP server for every request using the shared `NOTES`
 * KV binding, so notes survive between requests and across copies of the Worker.
 *
 * Notes tools publish a resource list-changed event through this handler's
 * notify controls. The handler's event bus is in-process, so the notification
 * reaches clients that currently hold an open `subscriptions/listen` stream on
 * this same handler instance; clients can also re-list whenever they choose.
 */
function onResourcesChanged(): void {
  handler.notify.resourcesChanged();
}

const handler = createMcpHandler(
  () => createServer(env, { resourcesChanged: onResourcesChanged }),
  {
    route: "/mcp",
    allowedOriginHostnames: ["claude.ai", "chatgpt.com", "chat.openai.com"],
  },
);

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
