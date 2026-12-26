import path from 'path';
import { defineConfig } from 'vitest/config';

const src = path.resolve(__dirname, `src`);

export default defineConfig({
	esbuild: { jsx: `automatic` },
	resolve: {
		alias: {
			'@components': `${src}/components`,
			'@utils': `${src}/utils`,
			api: `${src}/api`,
			pages: `${src}/pages`,
		},
	},
	test: { include: [`tests/**/*.test.{ts,tsx}`], restoreMocks: true },
});
