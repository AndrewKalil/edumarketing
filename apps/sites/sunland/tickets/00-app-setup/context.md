# Sunland site 00 — App setup

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
An empty, lint-clean, type-checked website app that pre-renders, resolves shared packages and has the folder structure every page ticket fills.

## What you will have at the end
- `apps/sites/sunland` (Vite, React 19, TypeScript strict, react-router-dom v7, react-query v5, `vite-react-ssg`)
- Aliases, SCSS Modules + Tailwind v3 + `classnames` as `cn`, self-hosted Open Sans
- `@kalortech/eslint-config` and Prettier
- One pre-rendered placeholder route

## What this builds on
Root workspace, `packages/domain`, `backend` types.

## Key concepts
**No antd.** The site is styled on theme CSS variables. Small bundle and design fidelity matter most.

**Pre-rendering from day one.** Adding it later changes how every page loads data.

**This site is one school's.** The slug is a constant and fixed copy lives in `src/constants/copy/`. Anything the admin edits still comes from data.

## References
- `apps/admin/` (config baseline)
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §2.2, §2.5
- `sunland-website-project/design-reference/assets/`
