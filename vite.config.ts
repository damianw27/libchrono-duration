import { gzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const projectRoot = process.cwd();

const gzipJavaScript = (): Plugin => ({
	name: 'gzip-javascript',

	generateBundle(_options, bundle) {
		for (const [fileName, output] of Object.entries(bundle)) {
			if (output.type !== 'chunk' || !/\.(?:cjs|js)$/.test(fileName)) {
				continue;
			}

			this.emitFile({
				type: 'asset',
				fileName: `${fileName}.gz`,
				source: gzipSync(output.code),
			});
		}
	},
});

export default defineConfig(({ mode }) => {
	const outputTarget = mode === 'browser-esm' ? 'browser' : 'node';
	const outputFormat = mode === 'node-cjs' ? 'cjs' : 'es';
	const outputDirectory = resolve(projectRoot, 'dist', outputTarget);

	return {
		plugins: [gzipJavaScript()],
		resolve: {
			alias: {
				'$root': resolve(projectRoot, 'src'),
				'$core': resolve(projectRoot, 'src/core'),
				'$generated': resolve(projectRoot, 'src/generated'),
				'$terms': resolve(projectRoot, 'src/terms'),
			},
		},
		build: {
			outDir: outputDirectory,
			emptyOutDir: false,
			lib: {
				entry: resolve(projectRoot, 'src/index.ts'),
				formats: [outputFormat],
				fileName: 'index',
			},
		},
	};
});
