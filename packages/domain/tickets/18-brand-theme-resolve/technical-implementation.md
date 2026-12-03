# Technical implementation

Files in `packages/domain/src/theme/`: `resolveBrandTheme.ts`, `resolveBrandTheme.utils.ts`, export from `index.ts`. Reuse `DeriveThemeInput` and `ThemeResult`.

```ts
export const hasApprovedPalette = (overrides: Record<string, string> | undefined): boolean;
export const isApprovedBrand = (input: DeriveThemeInput): boolean;
export const resolveBrandTheme = (input: DeriveThemeInput): ThemeResult =>
  deriveTheme({ ...input, overrides: isApprovedBrand(input) ? input.overrides : undefined });
```

Rules:
- A pinned `--color-primary` must equal `primary`, and a pinned `--color-accent` must equal `accent` (case-insensitive). Either mismatch drops **all** overrides.
- A token that is not pinned imposes no condition (overrides without a pinned primary or accent always apply).
- `hasApprovedPalette` is true only when `--color-primary` is pinned.
- `deriveTheme` is unchanged.
