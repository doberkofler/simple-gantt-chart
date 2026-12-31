# Agent Rules for simple-gantt-chart

`simple-gantt-chart` is a deprecated, dependency-free-at-runtime browser library that
renders Gantt charts as DOM markup. It is published as a UMD bundle plus a separate CSS
file and TypeScript declarations.

## Commands

```bash
pnpm install
pnpm run verify          # typecheck, Oxlint, Stylelint, Knip, Oxfmt, build, example build, Vitest coverage
pnpm run build           # dist/index.js, dist/index.css, dist/index.d.ts, dist/index.js.map, dist/package.json
pnpm run example:dev     # serve the TypeScript Vite example
pnpm run example:build   # build the TypeScript Vite example
pnpm run test
pnpm run test:coverage
pnpm run lint
pnpm run lint:css
pnpm run format
pnpm run format:check
```

Use pnpm only. Never invoke npm, Yarn, ESLint, Prettier or typescript-eslint for
repository development.

## Public contracts

- `main` must remain `./dist/index.js` with the UMD global `ganttchart`.
- `types` must remain `./dist/index.d.ts`.
- `dist/index.css` and `dist/index.js` are loaded directly by the documented script-tag
  usage, so those paths and the `gc_*` CSS class names must not change.
- `src/index.ts` exports `GanttChart` and the public TypeScript types. Runtime
  dependencies (`date-fns`, `scrollbar-size`, `uuid`) are bundled into `dist/index.js`;
  the published package has no runtime dependencies.
- The build generates `dist/package.json` to mark the built output as CommonJS so
  `require('simple-gantt-chart')` and script-tag usage keep working while the repository
  uses ESM tooling.

## Code style

- Strict TypeScript; no explicit or implicit `any`.
- Tabs for indentation, single quotes, semicolons; Oxfmt owns formatting.
- Use native private class fields and explicit `public`/`private` modifiers.
- Use inline type specifiers and `.js` extensions on relative imports.
- Keep functions small; the strict Oxlint limits in `oxc.config.ts` apply to source and
  tests. Fix code instead of adding suppressions or weakening configuration.

## Validation

A task is complete only after `pnpm run verify` passes. Documentation and examples changes
must not leave obsolete npm, webpack, Jest, ESLint, Prettier or Travis references in
development instructions.
