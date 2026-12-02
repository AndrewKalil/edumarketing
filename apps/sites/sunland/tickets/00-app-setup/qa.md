# Sunland site 00 — QA checklist

- [ ] `pnpm --filter sunland dev` serves a placeholder page
- [ ] `typecheck`, `lint` (zero warnings) and `build` pass
- [ ] The built `index.html` contains the page content, not an empty root
- [ ] Open Sans loads from `/fonts`, with no request to Google Fonts
- [ ] `import.meta.env` appears only in `src/constants/env.ts`
- [ ] No file in the app imports `antd`
