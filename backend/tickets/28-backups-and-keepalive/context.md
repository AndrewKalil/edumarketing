# Ticket 28 — Backups, keep-alive and housekeeping

## Parent
`tickets/10-ops-environments/context.md`

## Why this ticket exists
The Supabase free plan has no automated backups and pauses after seven days idle. Photos of children and a school's only copy of its content need a tested backup and restore path, and a handful of cleanup jobs must run so tables do not grow forever.

## What you will have at the end
- Nightly backup workflow: `supabase db dump` (schema + data, plus roles) and a Storage sync, encrypted, kept 30 days
- On-demand backup used before each production promotion
- Keep-alive workflow (every 3 days) calling `health`
- Housekeeping SQL jobs run by `pg_cron`: purge old messages, purge finished undone draft changes, orphan media report
- `platform_status` table, `record_platform_status()` and `platform_health()` (moved here from ticket 26)
- `docs/runbooks/restore.md` with a **tested restore drill**

## What this builds on
Tickets 16, 17, 25, 26, 27, 36. Tests are paused (CLAUDE.md): no pgTAP or script tests; QA is checked by hand against the local stack.

## Key concepts
**A backup you have not restored is not a backup.** The runbook includes a drill: restore the latest dump into a scratch Supabase project, run a script that compares row counts and checks that a sample of Storage objects opens, and record the date. The drill is repeated quarterly and after any major schema change.

**Encrypt before storing.** Dumps contain personal data (names, emails, messages). They are encrypted with `age` (public key in the repo, private key held by the owner offline) before being stored as GitHub Actions artifacts (30-day retention) and copied to a Cloudflare R2 bucket (10 GB free).

**Housekeeping rules** (each a named SQL function, scheduled with `pg_cron`, with a test):
| Job | Rule |
|---|---|
| `purge_old_messages()` | messages older than 12 months. Function already exists (migration `…006400_messages`); this ticket only schedules it |
| `purge_undone_changes()` | `undone`/`dropped` draft changes of drafts finished more than 30 days ago |
| `orphan_media()` (report only) | media older than 7 days that `media_is_referenced()` (ticket 36, migration `…002800_media_cleanup`) says nothing uses, and that is not already queued in `media_cleanup`; deletion is a deliberate admin action or a later job, never silent |

## Affected files
- `.github/workflows/{backup-nightly,keepalive}.yml`
- `scripts/backup/{backup.sh,restore-drill.sh,storage-sync.ts,verify-counts.ts,record-status.ts}`
- `backend/supabase/migrations/20260101006700_housekeeping.sql`, `…006800_platform_status.sql`, `…006900_platform_health.sql` (one concern each; timestamp naming, not `0024`)
- `package.json` script `backup:before-promotion`; `.github/workflows/promote-production.yml` (backup step reordered, see technical-implementation)
- `docs/runbooks/restore.md`

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §7 (free-tier risks and mitigations)
- `docs/schema.md` §2.11
