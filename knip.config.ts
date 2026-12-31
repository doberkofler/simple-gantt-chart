import {type KnipConfig} from 'knip';

const config: KnipConfig = {
	entry: ['src/__tests__/**/*.test.ts', 'examples/typescript/src/index.ts'],
	project: ['src/**/*.ts', '*.config.ts', 'examples/typescript/**/*.ts'],
};

export default config;
