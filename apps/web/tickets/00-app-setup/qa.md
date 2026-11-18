# Ticket 00 — QA checklist

- [ ] `pnpm --filter web dev` serves a placeholder page
- [ ] `typecheck`, `lint` (zero warnings), `test` and `build` pass
- [ ] Open Sans loads from `/fonts` (Network tab, no Google Fonts request)
- [ ] `~services`, `~components` etc. resolve in both Vite and `tsc`
- [ ] `import.meta.env` appears only in `src/constants/env.ts`
- [ ] A hex colour in a `.scss` file is flagged by stylelint
- [ ] The app builds without any `antd` import (`grep -rn "from \"antd\"" apps/web/src`)
- [ ] Visiting with an unknown school slug renders "This school website isn't set up yet." with HTTP-404 semantics (noindex meta)
