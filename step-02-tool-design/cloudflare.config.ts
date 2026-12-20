import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "learn-mcp-step-02",
		compatibilityDate: "2026-12-20",
		entrypoint,
		env: {
			// Shared KV store: every copy of the Worker reads and writes notes
			// through this binding instead of keeping them in memory.
			NOTES: bindings.kv({ id: "4d9aaea9af014124950d02b922b79d29" }),
		},
	},
});
