import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

const projectRoot = process.cwd();

export default defineConfig({
	resolve: {
		alias: {
			'$root': resolve(projectRoot, 'src'),
			'$core': resolve(projectRoot, 'src/core'),
			'$generated': resolve(projectRoot, 'src/generated'),
			'$terms': resolve(projectRoot, 'src/terms'),
			'$test': resolve(projectRoot, 'test'),
		},
	},
	test: {
		globals: true,
		include: ['test/**/*.spec.ts'],
		setupFiles: ['./vitest.setup.ts'],
		coverage: {
			provider: 'v8',
			reporter: ['lcovonly'],
			reportsDirectory: 'coverage/vitest',
			exclude: ['test/_helpers_/antlr-mocks.ts'],
		},
	},
});
