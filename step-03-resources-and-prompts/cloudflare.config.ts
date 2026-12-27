import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "learn-mcp-step-03",
		compatibilityDate: "2026-12-27",
		entrypoint,
		env: {
			// Shared KV store: every copy of the Worker reads and writes notes
			// through this binding instead of keeping them in memory.
			NOTES: bindings.kv({ id: "0fe48eb4cc1b4201958d929b962e1e52" }),
		},
	},
});
