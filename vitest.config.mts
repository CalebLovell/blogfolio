import path from "node:path";
import { defineConfig } from "vitest/config";

const src = path.resolve(import.meta.dirname, "src");

export default defineConfig({
	oxc: { jsx: { runtime: "automatic" } },
	resolve: {
		alias: {
			"@components": `${src}/components`,
			"@utils": `${src}/utils`,
			api: `${src}/api`,
			pages: `${src}/pages`,
		},
	},
	test: { include: ["tests/**/*.test.{ts,tsx}"], restoreMocks: true },
});
