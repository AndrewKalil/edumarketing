# 56 — Tier 2 launch: close the gaps

## Summary
Everything the Sunland proposal promises for Tier 2 (School-Managed Website) that is not built yet. Most child tickets already exist from earlier planning; this parent puts them in build order, adds the two missing ones, and tracks status.

## Why
The proposal promises staff accounts with per-section permissions, a working contact form, a site that refreshes after publishing, and staff training. Today Users, Messages, Activity and Profile are placeholders and `backend/supabase/functions/` does not exist.

## Goals
- Admin staff can be invited, limited to sections, and turned off.
- The contact form stores and emails messages; staff read them in Messages.
- Publishing rebuilds the public site (search and Facebook previews stay fresh).
- Staging and production deploy from CI with backups.
- Staff share an announcement to Facebook in one step.
- Office staff are trained and have a written guide.

## Scope
In: the children below, in order. Out: Tier 3 integrations (payments, RenWeb, auto-Facebook), tests (paused, see CLAUDE.md).

## Rules for every agent session
- Existing child tickets were written earlier. Before coding, re-read the ticket against current code and fix the ticket first if it is stale. Do not code from a stale ticket.
- Take the first row below whose status is not `done`. Do one child per session. Finish it, tick `qa.md`, update the status here, commit per the project convention.
- If a child needs something from a later row, stop and say so.

## Children (build order)
| # | Status | Ticket | Folder |
|---|---|---|---|
| 1 | done | Edge shared code + invite-user / deactivate-user | `backend/tickets/23-edge-invite-user` |
| 1b | done | List school users + `update_member` RPCs (prerequisite of row 2, missing from the original plan) | `backend/tickets/30-list-school-users-rpc` |
| 2 | done | Users and invitations screen | `apps/admin/tickets/28-users-invite` |
| 3a | done | `messages` table + read-state RPCs (ticket 16 was never built; prerequisite of row 3, missing from the original plan). Table, RPCs and purge done; role-based QA items need pgTAP-style fixtures, left unticked QA run 2026-12-16 against the local stack. | `backend/tickets/16-messages-activity` |
| 3 | partial | Edge: contact. Function, migration and config done; 3 QA items need a real email service or a deployed gateway (email content/reply-to, script escaping, CORS header) | `backend/tickets/24-edge-contact` |
| 4 | done | Messages screen. Built; 3 QA items need a running stack with a real contact submission (form message appears, handled toggle moves it, badge updates) QA run 2026-12-16 against the local stack. | `apps/admin/tickets/29-messages` |
| 5 | done | Your profile | `apps/admin/tickets/31-profile` |
| 6 | partial | Edge: trigger-rebuild. Migration and function done; SQL claim/retry/daily logic checked in local DB. Remaining QA items need Deno (not installed here) and a served function with a real or fake deploy hook; also the publish-trigger path needs a real publish | `backend/tickets/25-edge-trigger-rebuild` |
| 7 | partial | Activity feed. Built, lint and typecheck clean, title columns checked against the local DB. QA items need a running stack with a real publish and role fixtures (editor vs canteen manager), left unticked | `apps/admin/tickets/30-activity` |
| 8 | done | Edge: health. All QA checked against the local stack (public, service role, 405, 204, 503 with DB stopped, degraded). `platform_health()` moved to row 10 (needs `platform_status`). Not typechecked with Deno (not installed) |
| 9 | partial | CI and environments. Workflows, scripts and runbooks written; scripts checked locally (types drift, `service_role` grep). Workflow QA items need a GitHub remote and real staging/prod projects; the production apply step also needs row 10's backup script. Note: `check-migrations-immutable` flags the branch's rename of `002100_events_link_document` to `002150_...` against `main`; resolve before the first merge | `backend/tickets/27-ci-and-environments` |
| 10 | partial | Backups and keep-alive. Migrations (housekeeping + cron, `platform_status`, `platform_health()`), scripts, workflows and restore runbook done; SQL checked in local DB. Workflow, encryption, R2 sync and restore-drill QA items need `age`, a GitHub remote, R2 and real projects. Closes the row 9 gap: `backup:before-promotion` exists | `backend/tickets/28-backups-and-keepalive` |
| 11 | done | Conflict resolver. Page, service, route, Approvals "Resolve" link, banner link and dropped-changes note built; lint and typecheck clean. 8 QA items need a running stack with two real drafts (not run here) QA run 2026-12-16 against the local stack. | `apps/admin/tickets/12-conflict-resolver` |
| 11b | deferred | Public snapshot builder (`buildPublicSnapshot`, `getPreviewTables`, contract test vs `public_api`). Prerequisite of row 12, missing from the original plan | `packages/domain/tickets/08-public-snapshot` |
| 12 | deferred | Edge: preview-snapshot (needs row 11b) | `backend/tickets/32-edge-preview-snapshot` |
| 13 | deferred | Preview | `apps/admin/tickets/13-preview` |
| 14 | partial | First-run checklist. Built with 7 items (Theme of the year added back once Settings could edit it, ticket 57); lint and typecheck clean. QA items that need a running stack with a real empty school (empty-school layout, draft ticks item 1, hide per user, all done shows normal dashboard) left unticked | `apps/admin/tickets/07-first-run-checklist` |
| 15a | partial | Year rollover RPCs (backend 29 was never built; prerequisite of row 15, missing from the original plan). Migration `20260101007000` applied and checked by hand in the local DB (preview counts, draft contents, undo, publish, forbidden for editor, label collision). Left unticked: `db:reset` from scratch, partial-term-date rejection, `db:test` (paused). Found and fixed: publish folds `is_current=true` into the year insert, so the old year is cleared first | `backend/tickets/29-year-rollover-rpc` |
| 15 | done | Year rollover wizard. Built (4 steps, success screen, Settings entry link, route guarded by PublishDraft); lint and typecheck clean. Only the publish-outcome item is ticked (checked in SQL under 15a). The other 7 QA items need a running admin with a real draft and role fixtures, left unticked. Hero photo dropped from the wizard (ticket updated) QA run 2026-12-16 against the local stack. | `apps/admin/tickets/33-year-rollover` |
| 16a | partial | Create school RPCs (backend 31 was never built; prerequisite of row 16, missing from the original plan). Migration `20260101007100` applied and checked by hand in the local DB (create, duplicate slug/hostname atomic, off/on with public view and rebuild request, non-admin refused, overview). Ticket fixed: no site version 0, `set_school_active` raises FORBIDDEN and requests a rebuild. Left unticked: cross-school isolation, `db:reset` from scratch, `db:test` (paused) | `backend/tickets/31-create-school-rpc` |
| 16 | done | Platform schools / create school. List, 4-step wizard (crest dropped, see ticket), detail page (plan, domain, danger zone), `PlatformShell` + `PlatformRoute` built; lint, typecheck and `vite build` clean. All 8 QA items need a running admin with a platform admin account and role fixtures, left unticked. Backend side checked under 16a QA run 2026-12-16 against the local stack. | `apps/admin/tickets/32-platform-schools` |
| 17 | partial | Staff training guide. Guide (Markdown + PDF) and 60-minute agenda written from the current UI copy. Left: screenshots from staging, a real trial with a non-technical person, help contact placeholder. Found: Announcements is missing from the sidebar and dashboard quick actions (domain commit `bcd1d52`); the lock indicator is not built, so the guide has no "Start editing" step | `apps/admin/tickets/79-staff-training-guide` |
| 18 | partial | Share an announcement to Facebook (promised by the proposal; built in ticket 16, removed by ticket 91). Built, lint and typecheck clean, domain query checked on the local DB. Owner confirmed on staging: share window opens with the photo card. Left: composer button, disabled states, popup fallback, 390px, and whether the window can post as the school page | `apps/admin/tickets/113-facebook-share` |
| 19 | partial | Link preview (Open Graph tags) for announcement pages, so the shared post shows headline and photo. Built and seen in the local build. Left: crest fallback, escaping, and a Facebook Sharing Debugger check on staging | `apps/sites/sunland/tickets/44-announcement-link-preview` |

## QA run, 2026-12-16 (local stack)
Still open:
- Activity: a section editor (canteen) also sees school-wide rows (publishes, profile and branding changes). The `activity_read` policy allows rows with no section; decide whether that is intended.
- Contact: the inbox delivery and reply-to check needs a real send. Trigger-rebuild: `deno check` needs Deno.
- First-run checklist has 6 items (ticket says 7) and was not compared with the design PDF.
- CI, environments and backups (rows 9, 10): need the GitHub runs.
- Training guide: screenshots and a trial with a non-technical person. The Announcements menu blocker in ticket 79 is gone.
- `pnpm db:test` boxes stay open while tests are paused.

Rows 11b, 12 and 13 (live Preview) are deferred by owner decision: before launch staff check changes with the Review & publish before/after list and the staging site. Revisit after launch; if wanted, prefer a SQL-side draft overlay over the TypeScript snapshot mirror.

Rows 1–6 block launch. 7–10 before go-live. 11–16 can follow launch (the proposal puts the admin and training at end of January). Row 17 can run any time after row 2. Rows 18–19 ship with the admin (end of January).

## Go-live checklist (not code, owner does these)
- [ ] School confirms every `[square bracket]` placeholder in the seed
- [ ] Domain registered in the school's name, owner added as administrator
- [ ] Parental permission confirmed for every published student name or photo
- [ ] Production Supabase project and Cloudflare project created (ticket 9)
- [ ] Board minute recording approval (proposal section 9)
