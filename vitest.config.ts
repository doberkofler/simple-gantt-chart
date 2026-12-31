import {defineConfig} from 'vitest/config';

export default defineConfig({
	test: {
		environment: 'jsdom',
		include: ['src/__tests__/**/*.test.ts'],
		coverage: {
			enabled: false,
			provider: 'v8',
			include: ['src/**/*.ts'],
			exclude: ['src/__tests__/**'],
			reporter: ['text', 'html', 'lcov'],
			thresholds: {
				statements: 90,
				branches: 75,
				functions: 90,
				lines: 90,
			},
		},
	},
});
