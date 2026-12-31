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
	copy: [
		{from: 'src/index.css', to: 'dist', flatten: true},
		{from: 'scripts/package.json', to: 'dist', flatten: true},
	],
});
