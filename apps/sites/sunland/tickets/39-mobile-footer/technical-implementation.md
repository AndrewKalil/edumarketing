# Technical implementation

Styles only. No component, type or content change.

## `src/components/Footer/Footer.module.scss`
- `.columns`: replace `narrow:grid-cols-2 narrow:gap-8` with `narrow:grid-cols-3 narrow:gap-x-4 narrow:gap-y-10`.
- `.brand`: add `narrow:col-span-3 narrow:flex narrow:flex-col narrow:items-center narrow:text-center`.
- `.address`: keep as is; it inherits the centring.

## `src/components/Wordmark`
Check that the inverted wordmark centres inside a flex column (`.brand` is `inline-flex`). If it stretches, wrap nothing new: add `narrow:self-center` through the Footer's `.brand > a` rule in `Footer.module.scss`.

## Check
- `pnpm --filter sunland typecheck` and `npx eslint --fix` on the SCSS-adjacent files (zero warnings).
- Look at 360, 390, 768 and 1280px.
