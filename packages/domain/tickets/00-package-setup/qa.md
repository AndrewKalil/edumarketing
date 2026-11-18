# Ticket 00 — QA checklist

- [ ] `pnpm install` resolves `@edumarketing/domain` as a workspace package
- [ ] `import { } from "@edumarketing/domain"` resolves from both `apps/web` and `apps/admin` (after their setup tickets)
- [ ] `typecheck`, `lint` and `test` pass on the empty package
- [ ] `lint` fails on a default export (named exports enforced)
- [ ] `grep -rn "react\|supabase-js\|antd" packages/domain/package.json` finds no runtime dependency on them
- [ ] Coverage thresholds fail the run when a rules module drops below 100%
- [ ] The `contracts/` folder exists and is referenced from `docs/architecture.md`
