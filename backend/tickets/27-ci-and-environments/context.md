# Ticket 27 — CI and environments

## Parent
`tickets/10-ops-environments/context.md`

## Why this ticket exists
The owner's requirement: test everything locally, and be sure it works in production before pushing. That is only true if every change is proven against a real database in CI, staging mirrors production, and promotion to production is a deliberate, reviewable step.

## What you will have at the end
- `ci.yml`: runs on every PR (typecheck, lint, draft-constants check, migration checks, `service_role` grep, database reset + lint, types drift)
- `deploy-staging.yml`: on merge to `main`, applies migrations and deploys functions to **staging**, then smoke-checks the staging URLs
- `promote-production.yml`: manual, dry-run first, requires approval, then applies to **production** (needs the backup script from row 10 before it can run)
- Migration-immutability and type-drift checks
- Environment documentation and the secrets matrix
- `docs/runbooks/promotion.md`

## What this builds on
Tickets 00, 22, 25, 26.

**Updated for the current repo (row 9 of ticket 56).** Tests are paused (`CLAUDE.md`), so there are no unit, pgTAP, Deno or Playwright jobs. They get added when tests resume. The public site is `apps/sites/sunland`, not `web`. The smoke test is a `curl` of the `health` function and the two app URLs.

## Key concepts
**Three environments, same shape.**
| | Database | Apps |
|---|---|---|
| Local | `supabase start` | `pnpm --filter web dev`, `pnpm --filter admin dev` |
| Staging | Supabase project `edumarketing-staging` | Cloudflare Pages preview (web + admin) |
| Production | Supabase project `edumarketing-prod` | Cloudflare Pages production (web + admin) |

**What CI actually proves.** Migrations apply from zero (`db reset`), `db lint` is clean, committed types match the schema, SQL and TypeScript draft constants match, and the apps and `packages/domain` type-check and lint with zero warnings. Staging then proves the same migrations apply on top of existing data.

**Rules enforced mechanically**
- Merged migration files cannot be edited or deleted (fix forward)
- `pnpm db:types` output must equal the committed `database.types.ts`
- Zero lint warnings, zero TypeScript errors

**Free-plan note.** Supabase free allows two active projects: staging and production. Local is Docker, free.

## Affected files
- `.github/workflows/{ci,deploy-staging,promote-production}.yml`
- `scripts/ci/{check-migrations-immutable.sh,check-types-drift.sh,check-no-service-role.sh,smoke.sh}`
- `docs/runbooks/{promotion.md,environments.md}`
- `.env.example` (all variables documented)

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.1, §12, §13
- `~/.claude/knowledge_center/git/01-git-conventions.md`
