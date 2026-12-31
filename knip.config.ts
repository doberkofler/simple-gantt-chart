import {type KnipConfig} from 'knip';

const config: KnipConfig = {
	entry: ['src/__tests__/**/*.test.ts'],
	project: ['src/**/*.ts', '*.config.ts'],
};

export default config;
