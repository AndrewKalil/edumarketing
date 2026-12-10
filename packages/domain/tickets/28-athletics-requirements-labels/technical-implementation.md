# Technical implementation

- `packages/domain/src/school/school.types.ts`: add the two fields to `SchoolProfile` (not `SchoolDetails`; they are not linkable list-row facts).
- `packages/domain/src/draft/draft.constants.ts`: add the two labels next to `themeReference`.

```
pnpm --filter @edumarketing/domain typecheck
```
