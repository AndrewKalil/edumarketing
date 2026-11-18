# Ticket 00 — Technical implementation

## `package.json`
```json
{
  "name": "@edumarketing/domain",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "exports": { ".": "./src/index.ts" },
  "scripts": {
    "typecheck": "tsc -p tsconfig.json --noEmit",
    "lint": "eslint . --max-warnings=0",
    "test": "vitest run",
    "test:coverage": "vitest run --coverage"
  },
  "dependencies": {
    "ramda": "^0.32.0",
    "ramda-adjunct": "^6.1.0"
  },
  "devDependencies": {
    "@edumarketing/backend": "workspace:*",
    "@kalortech/eslint-config": "^1.5.0",
    "@types/ramda": "^0.31.1",
    "@vitest/coverage-v8": "^3.0.0",
    "typescript": "~5.7.2",
    "vitest": "^3.0.0"
  }
}
```

## `vitest.config.ts`
```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    coverage: {
      provider: "v8",
      include: ["src/**"],
      exclude: ["**/*.test.ts", "**/*.types.ts", "**/index.ts"],
      thresholds: { lines: 80, functions: 80, branches: 80 },
    },
  },
});
```
Rule modules (`visibility`, `permissions`, `theme`, `draft`) have a per-folder threshold of 100% (`thresholds` with glob keys).

## `src/index.ts`
Barrel only: `export * from "./types"; export * from "./visibility"; ...` as each module lands. Nothing else.

## Folder skeleton (empty, filled by tickets 01–07)
```
src/
  types/         # ticket 01
  visibility/    # ticket 02
  theme/         # ticket 03
  dates/         # ticket 04
  people/        # ticket 05
  permissions/   # ticket 06
  draft/         # ticket 07
  media/         # backend/tickets/20-storage (mediaPaths)
contracts/
  visibility-cases.json    # ticket 02
  permissions-matrix.json  # ticket 06
  draft-constants.json     # ticket 07 (generated from SQL in CI)
```

## Verification
```bash
pnpm --filter @edumarketing/domain typecheck
pnpm --filter @edumarketing/domain lint
pnpm --filter @edumarketing/domain test
```
