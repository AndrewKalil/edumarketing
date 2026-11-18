# Ticket 00 — QA checklist

- [ ] `pnpm install` succeeds at the repo root with `backend` in the workspace
- [ ] `pnpm db:start` boots the local stack; Studio opens at the printed URL
- [ ] `pnpm db:reset` exits 0 with no migrations
- [ ] `config.toml` has `public_api` in `[api].schemas`
- [ ] `config.toml` has `enable_signup = false`
- [ ] `pnpm db:types` writes `backend/types/database.types.ts`
- [ ] `import type { Database } from "@edumarketing/backend/types"` resolves in `apps/admin` after ticket `apps/admin/00-app-setup`
- [ ] `pnpm db:stop` stops containers cleanly
