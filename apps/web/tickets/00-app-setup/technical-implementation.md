# Ticket 00 — Technical implementation

## Dependencies
```
react react-dom react-router-dom @tanstack/react-query classnames ramda ramda-adjunct
@supabase/supabase-js @edumarketing/domain @edumarketing/backend (types only)
dev: vite @vitejs/plugin-react sass tailwindcss@3 postcss autoprefixer typescript vitest
     @testing-library/react @testing-library/jest-dom jsdom @kalortech/eslint-config
```
`@supabase/supabase-js` is used in `~integrations/supabase` only (anon key, `public_api` schema as the default: `createClient<Database>(url, key, { db: { schema: "public_api" }, auth: { persistSession: false } })`; the public site never signs in).

## Layout
```
src/
  components/  constants/  hooks/  integrations/supabase/  pages/  providers/  services/  styles/  types/  utils/
  App.tsx  main.tsx
```
Every folder has an `index.ts` barrel (empty ones start with `export {};`).

## Aliases (`vite.config.ts` and `tsconfig.app.json` paths)
`~` → `src`, `~components`, `~constants`, `~hooks`, `~integrations`, `~pages`, `~providers`, `~services`, `~types`, `~utils`.

## `src/constants/env.ts`
```ts
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
export const SCHOOL_SLUG = import.meta.env.VITE_SCHOOL_SLUG as string;
export const SITE_URL = import.meta.env.VITE_SITE_URL as string;
```

## Tailwind
`content: ["./index.html", "./src/**/*.{ts,tsx}"]`; `theme.extend.colors` maps names to CSS variables (`primary: "var(--color-primary)"`, `tint1: "var(--color-tint-1)"`, …) so utilities such as `bg-tint1` never contain hex values. Breakpoints match design spec §2.5 (960px is the menu switch).

## Verification
```bash
pnpm --filter web typecheck && pnpm --filter web lint && pnpm --filter web test && pnpm --filter web build
```
