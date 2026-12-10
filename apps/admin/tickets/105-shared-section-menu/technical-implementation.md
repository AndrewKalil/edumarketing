## Files
- `src/components/SectionLayout/` (SectionLayout, SectionMenu, SectionLink, SectionSheet, hooks, types, constants, barrels) moved with `git mv`
- `AcademicsLayout` becomes a thin wrapper that passes Academics items
- `ACADEMICS_PAGE_COPY.menuLabel` stays in Academics; `menuLabel` is a prop
- Export from `~components`; `npx eslint --fix`; `pnpm -r typecheck`
