import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import {defineConfig} from 'tsdown';

export default defineConfig({
	entry: {index: 'src/index.ts'},
	format: ['umd'],
	globalName: 'ganttchart',
	dts: false,
	deps: {onlyBundle: false},
	outputOptions: {entryFileNames: 'index.js'},
	outDir: 'dist',
	clean: true,
	target: 'es2024',
	platform: 'browser',
	sourcemap: true,
	copy: [{from: 'src/index.css', to: 'dist', flatten: true}],
	hooks: {
		'build:done': async () => {
			// The repository uses ESM, while the published bundle is loaded as CommonJS.
			const manifest = JSON.stringify({type: 'commonjs'}, undefined, '\t');
			await writeFile(path.resolve(import.meta.dirname, 'dist/package.json'), `${manifest}\n`);
		},
	},
});
