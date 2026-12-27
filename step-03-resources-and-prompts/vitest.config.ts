import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
	plugins: [cloudflareTest({ config: true })],
	test: {
		// Each test file starts its own Workers runtime; allow for cold starts.
		testTimeout: 20000,
	},
});
