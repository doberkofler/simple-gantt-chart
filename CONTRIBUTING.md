# Contributing

See the [README](./README.md) for library usage. This file covers repository development.

## Development setup

```bash
pnpm install
```

Node.js 26 and pnpm are required. Do not use npm or Yarn and do not commit lockfiles other
than `pnpm-lock.yaml`.

## Scripts

- `pnpm run verify` - Complete verification: typecheck, Oxlint, Stylelint, Knip, Oxfmt,
  build, and Vitest coverage.
- `pnpm run typecheck` - Type-check source, configuration, and tests with `tsc --noEmit`.
- `pnpm run lint` - Run Oxlint with type-aware linting.
- `pnpm run lint:css` - Run Stylelint on CSS.
- `pnpm run format` - Format with Oxfmt.
- `pnpm run format:check` - Verify formatting without writing.
- `pnpm run knip` - Check unused files, exports, and dependencies.
- `pnpm run build` - Build `dist/index.js`, `dist/index.css` and declarations.
- `pnpm run watch` - Rebuild the bundle in watch mode.
- `pnpm run test` - Run unit tests with Vitest.
- `pnpm run test:coverage` - Run unit tests with coverage thresholds.
- `pnpm run generate-types` - Emit declaration files to `dist/`.
- `pnpm run create-package` - Verify and create a package tarball with `pnpm pack`.
- `pnpm run example:dev` - Run the TypeScript Vite example locally.
- `pnpm run example:build` - Build the TypeScript Vite example.

## Tooling

- pnpm owns dependency management.
- Oxlint with `oxlint-tsgolint` owns type-aware semantic linting (`oxc.config.ts` holds
  the shared baseline; `oxlint.config.ts` holds project overrides).
- Oxfmt owns formatting (`oxfmt.config.ts`).
- Stylelint owns CSS linting.
- tsdown bundles the UMD library and generates `dist/package.json`;
  `tsc -p tsconfig.declaration.json` emits declarations.
- Vite builds the TypeScript example from the local library sources.
- Vitest with jsdom runs the unit tests and V8 coverage.

## Verification

Run the complete gate before submitting changes:

```bash
pnpm run verify
```

`verify` is non-interactive, works from the repository root, and is the command used by
GitHub Actions in `.github/workflows/ci.yml`.

## Examples

- `examples/helloworld/index.html` loads the built UMD bundle and CSS from `dist/`.
- `examples/typescript` is a Vite + TypeScript example using the local library source.
  Run it with `pnpm run example:dev` or build it with `pnpm run example:build`.
