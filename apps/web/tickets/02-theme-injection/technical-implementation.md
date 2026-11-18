# Ticket 02 — Technical implementation

```tsx
// SchoolTheme.tsx
export const SchoolTheme = (props: SchoolThemeProps) => {
  const { tokens } = props;
  const css = useMemo(() => toCssVariables(tokens), [tokens]);
  return (
    <Head>
      <style id="school-theme">{css}</style>
      <meta name="theme-color" content={tokens["--color-primary"]} />
    </Head>
  );
};
```
`Head` is the head manager chosen in ticket 15 (`react-helmet-async` or the SSG library's own). Place `SchoolTheme` at the top of `App`.

`globals.scss` examples (no hex): `body { color: var(--color-ink); background: #fff; }` → **white is also a token** (`--color-white`) to satisfy the lint rule. Link, focus and heading colours all reference variables; focus outline `2px solid var(--color-accent)`, on dark surfaces `var(--color-accent-on-dark)`.

Tailwind mapping (`tailwind.config.js`):
```js
colors: { primary: "var(--color-primary)", "primary-hover": "var(--color-primary-hover)",
          tint1: "var(--color-tint-1)", tint2: "var(--color-tint-2)", ink: "var(--color-ink)",
          muted: "var(--color-muted)", accent: "var(--color-accent)", /* … all tokens */ }
```
For `rgb(var(--color-primary-deep-rgb) / .82)` hero overlays use a SCSS module with `@apply`-free raw CSS **only** for that expression (documented exception, no hex).

## Dev theme page
`/__theme` (dev only, excluded from the sitemap and from the production build via `import.meta.env.DEV`): swatches for every token with its name, hex and the contrast pairs from `CONTRAST_PAIRS` showing pass/fail. Used to compare against the PDFs for navy+red, maroon+gold, light blue.

## Tests
- `SchoolTheme` renders a `<style id="school-theme">` containing every token
- Missing tokens fall back to `deriveTheme(...)` and warn
- A lint test: `stylelint "src/**/*.scss"` has zero `color-no-hex` violations
- Snapshot-free: assert `getComputedStyle(document.documentElement).getPropertyValue("--color-primary")` equals the school's primary after mounting
