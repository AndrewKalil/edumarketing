# Ticket 10 — Ops and environments

## Why this ticket exists
The owner wants to test everything locally and be sure it works in production before pushing. This ticket builds that safety net: environments, CI that runs the whole stack, a promotion process, backups and keep-alive.

## Goals
- Local → staging → prod, each with its own Supabase project and Cloudflare Pages deployment
- CI on every PR: typecheck, lint, vitest, `supabase db reset && supabase test db`, Playwright + axe against the local stack
- Merge to `main` → `db push` to staging + preview deploy; prod is a manual, dry-run-first promotion
- Nightly DB dump and storage backup; keep-alive cron
- Runbooks: restore drill, promotion checklist

## Scope
In: workflows, scripts, docs. Out: product features.

## What this builds on
All other tickets (CI runs their tests).

## Children (all under `backend/tickets/`)
`27-ci-and-environments`, `28-backups-and-keepalive`

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.1, §7, §12, §13
- `docs/architecture.md`
