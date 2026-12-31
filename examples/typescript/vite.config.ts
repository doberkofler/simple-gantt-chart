import path from 'node:path';
import {defineConfig} from 'vite';

const root = path.resolve(import.meta.dirname, '../..');
const example = import.meta.dirname;

export default defineConfig({
	resolve: {
		alias: {'simple-gantt-chart': path.resolve(root, 'src/index.ts')},
	},
	build: {
		rolldownOptions: {input: path.resolve(example, 'index.html')},
		outDir: path.resolve(example, 'dist'),
		emptyOutDir: true,
	},
});
