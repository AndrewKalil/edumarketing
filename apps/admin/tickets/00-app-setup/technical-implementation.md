# Ticket 00 — Technical implementation

## Dependencies
As `../adullam/frontend/package.json` (antd ^6.4, `@kalortech/*`, react-query ^5, formik ^2.4, yup, lucide-react, ramda, ramda-adjunct, classnames) plus `@supabase/supabase-js`, `@edumarketing/domain`, `@edumarketing/backend` (types), `@hello-pangea/dnd` (already used by `DragSortCardList`), `browser-image-compression` (ticket 14), `react-markdown`.

## Folder structure (global standard)
```
src/
  components/  constants/  hooks/  integrations/supabase/  pages/  providers/  services/  styles/  types/  utils/
  routes/               # route table + guards (ticket 04)
  App.tsx  main.tsx
```
Each module folder has an `index.ts` barrel.

## Env (`src/constants/env.ts`)
`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `FUNCTIONS_URL`, `WEB_URL` (preview iframe + "View website"), `APP_URL`. The service-role key must never appear: CI fails on `service_role` under `apps/` (backend ticket 27).

## Routing
`AppRoute` enum in `~constants/routes.ts`; `React.lazy` per page; `<meta name="robots" content="noindex">` in `index.html`.

## Verification
```bash
pnpm --filter admin typecheck && pnpm --filter admin lint && pnpm --filter admin test && pnpm --filter admin build
```
The build output must not contain the string `service_role`.
