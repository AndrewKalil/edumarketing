# Ticket 06 — Technical implementation

Tests are paused (project `CLAUDE.md`): no test files. The "Tests" section at the end is the behaviour list QA walks through by hand.

## Reality checks (verified against migrations `…0000–1400`, `database.types.ts`, `packages/domain`, admin code)
Each one changes the first draft of this ticket.

1. **Most data sources do not exist yet.** Migrations stop at the draft engine. There are **no** `messages`, `lunch_weeks`, `students`, `events`, `athletics` tables and no `platform_health()` / `platform_status` (backend 26 and 28 not built, backend 07/09/10/16 not built). What exists: `drafts`, `draft_changes`, `activity_log`, `school_years` (+ `current_school_year` view), `school_storage_usage(p_school)` RPC, `schools` (`plan`, `timezone`), `school_members`, `member_sections`, `media`. Rules and cards that need a missing table ship as **dormant**: the pure rule function exists with its input type, the input hook returns `null` ("source not available"), and the item never shows. They switch on in the ticket that adds the table (see "Deferred inputs"). Nothing queries a table that is not in `database.types.ts`.
2. **Canteen dashboard is unreachable as written.** Domain `getLandingRoute` sends a one-section user straight to that section, and `isNavigationItemVisible` hides the Dashboard entry for every section editor. Canteen = exactly `[lunch]` is a one-section user, so they never see a dashboard. The original "single section → straight to that section (the dashboard remains in the menu)" also contradicts the domain (section editors get no Dashboard menu entry). See open question 1.
3. **`getDashboardVariant` lives in `packages/domain`**, not in `DashboardPage.utils.ts`: it is a pure function of `Membership`, next to `getLandingRoute`/`getAllowedSections`, and reads `SectionKey`. The page maps the enum to a component.
4. **Roles are `school_admin | editor | section_editor`** (no "platform" role). Platform admin = `membership.role === null` with `isPlatformAdmin`, read through `canManagePlatform`. A platform admin who also opens a school (`/s/:slug/dashboard`) must see the school-admin dashboard for that school; the Platform card is an **extra card on top**, not a replacement. See open question 2.
5. **Submitted drafts need no stub.** `useSubmittedDrafts` (stub, provisional `SubmittedDraft` shape in `~types/drafts.ts`) feeds the approvals button; the dashboard uses its own count query: `drafts` where `school_id = :school and status = 'submitted'`, `{ count: "exact", head: true }`. `drafts_read` RLS lets school admins read all drafts of the school, so the count is school-wide. Replacing the stub is ticket 11's job; 06 does not touch it. The two draft items ("Drafts waiting for approval", "Drafts older than 7 days") link to `SchoolRoutePath.Review` as built; ticket 11 adds the Approvals page (`SchoolRoutePath.Approvals`) and repoints both links there, because `/review` shows the viewer's own draft.
6. **"Drafts older than 7 days"** counts `status in ('open','conflicted')` drafts with `created_at < now - 7 days`, any owner (admin-visible via RLS). Threshold is a named constant (`STALE_DRAFT_DAYS = 7`). `submitted` is already its own item.
7. **Storage** is an RPC, not a table: `school_storage_usage(p_school)` → `{ bytes_used, bytes_limit }` (limit is hard-coded 1 GB in SQL; the app never hard-codes it, it uses `bytes_limit`). `is_member()` includes platform admins, so the same RPC works per school for the Platform card. "Above 80%" = `STORAGE_WARNING_RATIO = 0.8`.
8. **Year rollover rule** reads `school_years` where `is_current`: due when there is no current row or `ends_on` (a `date`) is before today in school time. `schools.timezone` is the school's IANA zone (`School.timezone`). No new dependency: the date maths uses `Intl.DateTimeFormat` with the zone.
9. **Thursday rule needs `lunch_weeks`** (does not exist). Dormant (see 1), but the pure function and the school-time weekday helper are written now so it only needs an input.
10. **"Students needing consent"** = computed state on `students` (no `consent_recorded_at`), `docs/schema.md` §4. No table yet → dormant. Note the original wording ("students in a pending draft change without consent") needs a draft-overlay read; revisit when the table lands.
11. **Platform card health/backup** depends on backend 26/28, absent. The card ships with schools count, plans and storage per school (real), and health + backup rows show "Unknown" (the ticket's own failure rule) until the RPC exists.
12. **Tests are paused.** The "Tests" list below is a behaviour list for manual QA.

## Data (one hook per card; each a single small query)
`useNeedsAttentionInputs()` gathers the real counts with `select(..., { count: "exact", head: true })` queries (RLS-filtered): submitted drafts, stale drafts, current school year, storage usage. Dormant inputs return `null`. `getNeedsAttention(inputs, context)` in `DashboardPage.utils.ts` turns them into the ordered, capped list `[{ key, label, count, href }]` (max `NEEDS_ATTENTION_MAX = 5`). Service files: `~services/dashboard/` (`dashboard.ts`, `.types.ts`, `.constants.ts` with `DASHBOARD_QUERY_KEYS`), `~services/activity/` (recent `activity_log` rows, newest first, limit constant).

## Selecting the dashboard
`getDashboardVariant(membership)` (domain, `DashboardVariant`) returns `SchoolAdmin | Editor | Coach | SectionTiles`. Decided: no Canteen variant (a `[lunch]`-only editor lands on Lunch, domain unchanged) and no Platform variant (the Platform card is an extra card on the school-admin dashboard for platform admins). Coach = exactly `[athletics, events]` (`COACH_SECTIONS`); other section editors get tiles. `DashboardBody` maps variant → component with a `Record<DashboardVariant, …>`.

## Deferred inputs (turn on in the ticket that adds the table)
| Input | Needs | Ticket |
|---|---|---|
| Unread messages | `messages.read_at` | backend 16 |
| Next week's lunch | `lunch_weeks` | backend 09 |
| Students needing consent | `students` | backend 10 |
| Health, last backup | `platform_health()` | backend 26, 28 |
| Canteen this/next week, coach teams | lunch, athletics tables | backend 09, 10 |

Canteen and Coach dashboards: built now as the layout shell with the data blocks reading deferred inputs ("Not available yet" is not shown to users: a block with no source is omitted). See open question 3.

## Where things live
`NeedsAttention/NeedsAttention.{constants,types,utils,hooks}` hold the rule constants (`NEEDS_ATTENTION_MAX`, `STALE_DRAFT_DAYS`, `STORAGE_WARNING_RATIO`, Thursday boundary) and the pure `getNeedsAttention`, not `DashboardPage.utils.ts`. `DashboardPage.utils.ts` only has `getSectionLinks`. `useCurrentSchool` (`~hooks`) gives the school and absolute links. `formatBytes` is in `~utils`. Built: `PlatformCard`, `NeedsAttention`, `QuickActions` (section shortcuts), `RecentActivity`, `SectionTiles`, `CoachDashboard` (shell), variant components. Not built (no source yet): `ComingUp`, `OnTheWebsiteNow`, `CanteenDashboard`.

## Verification (no tests)
`pnpm --filter admin typecheck`, `pnpm --filter admin lint` (zero warnings), then a manual run walking `qa.md`.

## Behaviour list (walked in QA, not automated)
- `getNeedsAttention`: each live rule on/off, cap at 5, stable ordering, dormant inputs never appear
- Variant selection for every role/section combination
- Platform card: real schools/plans/storage, health and backup "Unknown", a failed storage call does not break the page
- Section editor with 3 sections: tiles at 390px
- Network tab: a handful of small queries

## Decisions (resolved: recommendations accepted)
1. **Canteen dashboard reachability.** Domain landing sends `[lunch]`-only users to the Lunch screen and hides Dashboard from section editors. Options: (a) keep domain as is; Canteen/Coach dashboard only appear for multi-section editors, drop the Canteen variant for single-section users (recommended: matches design §9.5 text and ticket 04, nothing to change in the domain); (b) change domain so `[lunch]` and `[athletics, events]` land on a dashboard and show a Dashboard menu item (touches ticket 04 and `getLandingRoute`).
2. **Platform admin placement.** Recommendation: Platform card only on `/s/:slug/dashboard` for platform admins, above the school dashboard; the full per-school table stays in ticket 32 (platform schools).
3. **Scope now.** Recommendation: build everything that has real data (Platform card minus health/backup, Needs attention with submitted/stale/storage/rollover, Quick actions, Coming up (omitted until events exist), On the website now (omitted until a live source exists), Recent activity, Editor dashboard, SectionTiles with mobile tiles) and the Canteen/Coach shells without data blocks. Alternative: do only the pure rules, variant function and the cards that have data, and leave Canteen/Coach to the backend tickets that add their tables.
