# Sunland site 00 — Technical implementation

## Spike first
Confirm `vite-react-ssg` works with react-router-dom v7 and React 19. If not, use React Router's prerender, then a small `react-dom/server` script. Record the choice here before building on it.

## Workspace
Add `- "apps/sites/*"` to `pnpm-workspace.yaml`. Package name `sunland`.

## Dependencies
```
react react-dom react-router-dom @tanstack/react-query classnames ramda ramda-adjunct
@supabase/supabase-js @kalortech/shared-logic @edumarketing/domain @edumarketing/backend vite-react-ssg
dev: vite @vitejs/plugin-react sass tailwindcss@3 postcss autoprefixer typescript eslint @kalortech/eslint-config
```
Install any other peer dependencies `@kalortech/shared-logic` asks for.

## Layout
```
apps/sites/sunland/
  public/{fonts,images}/
  src/{components,constants,hooks,integrations/supabase,pages,providers,services,styles,types,utils}/
  src/{main.tsx,routes.tsx,App.tsx}
  index.html  vite.config.ts  tsconfig*.json  tailwind.config.js  postcss.config.js  eslint.config.js  .env.example
```
Aliases: `~`, `~components`, `~constants`, `~hooks`, `~integrations`, `~pages`, `~providers`, `~services`, `~types`, `~utils`.

## Constants
```ts
// src/constants/env.ts
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
export const SITE_URL = import.meta.env.VITE_SITE_URL as string;

// src/constants/school.ts
export const SCHOOL_SLUG = "sunland";
```
`src/constants/routes.ts` holds the `AppRoute` enum.

## Supabase client
```ts
export const supabase = createClient<Database, "public_api">(SUPABASE_URL, SUPABASE_ANON_KEY, {
  db: { schema: "public_api" },
  auth: { persistSession: false },
});
```

## Tailwind
Colour names map to CSS variables (`primary: "var(--color-primary)"`). The menu breakpoint is 960px.

## Docs
Update `CLAUDE.md` (Commands: `pnpm --filter sunland dev`) and the layout tree in `docs/architecture.md`.

## Commands
```bash
pnpm install
pnpm --filter sunland typecheck && pnpm --filter sunland lint && pnpm --filter sunland build
```
