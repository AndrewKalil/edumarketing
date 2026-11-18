# Ticket 27 — CI and environments

## Parent
`tickets/10-ops-environments/context.md`

## Why this ticket exists
The owner's requirement: test everything locally, and be sure it works in production before pushing. That is only true if every change is proven against a real database in CI, staging mirrors production, and promotion to production is a deliberate, reviewable step.

## What you will have at the end
- `ci.yml`: runs on every PR (typecheck, lint, unit tests, database tests, function tests, end-to-end tests)
- `deploy-staging.yml`: on merge to `main`, applies migrations and deploys functions and apps to **staging**
- `promote-production.yml`: manual, dry-run first, requires approval, then applies to **production**
- Migration-immutability and type-drift checks
- Environment documentation and the secrets matrix
- `docs/runbooks/promotion.md`

## What this builds on
Tickets 00, 22. (The CI skeleton from ticket 00 grows here.)

## Key concepts
**Three environments, same shape.**
| | Database | Apps |
|---|---|---|
| Local | `supabase start` | `pnpm --filter web dev`, `pnpm --filter admin dev` |
| Staging | Supabase project `edumarketing-staging` | Cloudflare Pages preview (web + admin) |
| Production | Supabase project `edumarketing-prod` | Cloudflare Pages production (web + admin) |

**What CI actually proves.** Migrations apply from zero (`db reset`), pgTAP passes (permissions, merge, constraints), edge functions' Deno tests pass, the apps type-check/lint/test, and Playwright runs the real admin and web against the local stack. Staging then proves the same migrations apply on top of existing data.

**Rules enforced mechanically**
- Merged migration files cannot be edited or deleted (fix forward)
- `pnpm db:types` output must equal the committed `database.types.ts`
- Zero lint warnings, zero TypeScript errors

**Free-plan note.** Supabase free allows two active projects: staging and production. Local is Docker, free.

## Affected files
- `.github/workflows/{ci,deploy-staging,promote-production}.yml`
- `scripts/ci/{check-migrations-immutable.sh,check-types-drift.sh}`
- `docs/runbooks/{promotion.md,environments.md}`
- `.env.example` (all variables documented)

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.1, §12, §13
- `~/.claude/knowledge_center/git/01-git-conventions.md`
