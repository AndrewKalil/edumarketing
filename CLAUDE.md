# EduMarketing — Claude Code Standards

Multi-tenant school marketing website platform. First tenant: Sunland Baptist Academy. Staff edit content in an admin panel; the public site is each school's single source of truth.

Global standards in `~/.claude/CLAUDE.md` and `~/.claude/knowledge_center/` apply to all frontend code. This file adds project rules and **overrides** them where stated.

## Read first

| File | What it holds |
|---|---|
| `docs/architecture.md` | Repo layout, the "three doors" into the backend, why no Express |
| `docs/schema.md` | Full database design: ER diagrams, permissions, draft/publish engine, flows |
| `sunland-website-project/` | **Reference only** (design spec, design system, seed data, original schema). When it conflicts with `docs/`, `docs/` wins |
| `sunland-design-pdfs/` | Visual reference for every screen (public, states, admin, theming) |

## Key paths

| Path | Purpose |
|---|---|
| `apps/sites/<school>/` | One public website per school. Vite + React 19 + react-router-dom v7, pre-rendered. Site tickets live in `apps/sites/<school>/tickets/` |
| `apps/admin/` | Admin SPA. Vite + antd v6 + `@kalortech/shared-components` + `@kalortech/shared-logic` |
| `backend/` | The one Supabase project both apps use (`backend/supabase/{migrations,functions,tests,seed.sql}`) |
| `packages/domain/` | Pure TypeScript shared by both apps: types, visibility rules, `deriveTheme`, dates, labels, permission map |
| `tickets/` | Parent tickets |
| `apps/sites/<school>/tickets/`, `apps/admin/tickets/`, `backend/tickets/`, `packages/domain/tickets/` | Child tickets |

## Ticket workflow (mandatory for every feature/fix)

Every piece of work starts with a ticket. Do not write implementation code until the tickets are reviewed and approved.

```
edumarketing/
  tickets/<NN>-<slug>/context.md              # Parent: summary, goals, scope, links to children
  <apps/sites/<school>|apps/admin|backend|packages/domain>/tickets/<NN>-<slug>/
    context.md                                # ## Parent link, why, end state, builds on, references
    technical-implementation.md               # Exact code: SQL, signatures, file lists, commands
    qa.md                                     # Checklist; every box is one observable behaviour
```

1. Create the parent first, then children. A change that touches one area has one child.
2. Each child `context.md` starts with `## Parent` pointing to the parent path. Each parent lists every child with its path.
3. Numbers start at `00` and are independent per folder.
4. Tickets reference files by path (design docs, schema sections, existing code).

## Backend rules (the clean part)

1. **Rules live in the database**: constraints, RLS, RPCs. Tests prove them. The apps never re-implement a rule the DB enforces; they only mirror it for UX.
2. **One concern per migration file**, numbered, never edited after merge. Fix forward with a new migration.
3. **No dynamic-SQL generators for policies.** Every content table calls `apply_content_policies('<table>', '<section>')` explicitly in its own migration.
4. **Live tables are written only by `publish_changes()`.** The admin writes drafts through `record_change()`. See `docs/schema.md` §2.11.
5. **Every RPC and policy ships with pgTAP tests** in `backend/supabase/tests/`. No test, no merge.
6. **Edge Functions are thin**: parse → guard → call → respond. Shared code in `functions/_shared/` with file separation. The service-role key exists only there.
7. Never edit `backend/types/database.types.ts` by hand; run `pnpm db:types`.
8. Named constants for every number and string that carries meaning (`EDIT_LOCK_TTL_MINUTES`, `ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS`). SQL and `packages/domain` mirror each other, and a test asserts they match.

## Testing: paused

**No tests for now** (unit, pgTAP, Playwright). This overrides the global testing standard and backend rule 5 above, to save agent tokens early on. Skip test files, test config and test QA items in tickets. Owner will say when tests resume.

## Frontend rules (project-specific)

- Both apps follow the global knowledge-center rules (file separation, named exports, `on[Action]Handler`, shared-components first, `useFormik`, services layer). `@kalortech/eslint-config` is enforced: `npx eslint --fix <file>`, zero warnings.
- **No Save buttons.** Admin fields autosave through `useAutosaveField` (blur / drop / confirm). See `apps/admin/tickets/08-use-autosave-field`. Exception: a drawer that adds or edits one item as a whole (the Lunch item drawer, `apps/admin/tickets/39-lunch-item-drawer`) has a Save footer button and writes one atomic batch to the draft only on Save.
- **No brand colours in code.** Every colour comes from the school's theme tokens (`deriveTheme`). Lint enforces no hex literals outside theme files.
- **No school-specific values in the admin or shared packages.** Names, labels, contact details and copy come from data. A school's own website may hold its fixed copy; anything the admin edits still comes from data.
- **Never invent facts.** Text in `[square brackets]` in the seed is a placeholder the school must confirm.
- Apps import server data only through their `~services` layer; no component or page talks to Supabase directly.
- Typecheck with `pnpm -r typecheck` (per app: `tsc -p tsconfig.app.json --noEmit`).

## Admin visual design standards

These apply to all `apps/admin/` work. The goal: a tool that feels like it belongs to the school's brand, not a generic SaaS template.

### Sidebar — always dark
The sidebar background is `var(--color-sidebar-bg)`, which is derived from `var(--color-primary-deep)`. When `deriveTheme` writes a school's brand tokens to `:root` at runtime, the sidebar color updates automatically — no code changes needed per tenant. The white-opacity overlays (text, hover, active, line) work on any dark brand color. The CSS variables in `apps/admin/src/styles/theme-defaults.scss` provide the full set:

| Token | Purpose |
|---|---|
| `--color-sidebar-bg` | Sidebar background — deep forest green |
| `--color-sidebar-text` | Body text at 82% white opacity |
| `--color-sidebar-muted` | Labels and secondary text at 46% white opacity |
| `--color-sidebar-hover` | Hover state background |
| `--color-sidebar-active` | Active item background |
| `--color-sidebar-active-text` | Active / full white text |
| `--color-sidebar-line` | Divider lines at 10% white opacity |

Nav active state: white text + `var(--color-accent)` (gold) left-border indicator. Never reintroduce `--color-primary` text or `--color-tint-1` backgrounds in sidebar components.

### Cleaner look (ticket `apps/admin/tickets/88-google-apps-restyle`)
The admin follows a quieter, Google-apps-like language, still in the school's brand. Shape tokens live in `App.tsx` (`THEME`) and `theme-defaults.scss`; never hardcode radii or shadows.
- **Surfaces:** a page's lists sit on one white sheet (`--radius-sheet`, 16px, no border) on the tinted page background. No boxes inside boxes.
- **Rows:** thin `--color-row-line` separators, `--color-row-hover` tint, row tools (drag, archive) visible on hover and focus. Normal state carries no tag; only exceptions ("Needs a photo", "Hidden") show.
- **Controls:** buttons with 8px corners (never pill or circle); inputs and selects 40px with 8px corners; filters as chips; search as a rounded filled bar.
- **Top bar:** page background (no white strip, no border), chevron breadcrumb, rounded count badge, cloud "Saved to your draft", square-rounded primary plus button (8px, not a circle).
- **Dialogs:** `--radius-dialog` (24px), 22px title, footer "Changes save to your draft as you type." next to Done.
- **Shadows** only on floating things (dialogs, popovers, floating add buttons, bottom sheets): `--elevation-1`, `--elevation-2`.
- Pages not yet moved to the sheet look still use `CardSection` headers and `admin-table`; ticket 88 tracks the migration.

### Data tables
Real tables keep the `admin-table` class (defined in `apps/admin/src/styles/globals.scss`): header row `font-weight: 600`, `--color-muted`; data rows with a bottom line and hover tint. Never render a bare unstyled `<table>`.

### Page headers
`PageHeader` has a bottom border (`border-b border-[color:var(--color-line)] pb-5`) that separates the title / actions area from the content. All page patterns use `PageHeader`; do not bypass it. Page title: `text-2xl font-semibold text-[color:var(--color-ink)]`.

### Cards
`DashboardCard` uses `p-5`, `gap-4`, and a card title style of `text-sm font-semibold text-[color:var(--color-primary)]`. Edit-page cards use `CardSection` (`~components/CardSection`), not antd `<Card title>`; field spacing inside uses `gap-5`.

### Field layout
Input fields in edit pages stack the label **above** the input (label-on-top). Use `FormControlLabel` from `@kalortech/shared-components` as the wrapper. This is the standard for all inputs across the app.

### Topbar interaction model
- The topbar is the single surface for primary actions and lock state — these must never scroll away with the content.
- **Primary actions** (e.g. "New event", "New announcement") go into the topbar via `useSetTopBarActions` called inside the page pattern (`ListPage`, `BoardPage`, etc.). Pages pass their `primaryAction` prop to the pattern; the pattern pushes it to the topbar. The create/add action is always a **themed-primary icon-only plus button** (`<Button type="primary" icon={<Plus/>}/>`) with the full label as a `Tooltip`. Never a text button.
- **Edit-page item actions** (Archive/Restore, Duplicate, Delete) are **individual icon buttons** in the topbar — never grouped in an overflow/dropdown menu. Each action is a `Tooltip`-wrapped `Button type="text"` with a lucide icon (`Archive`/`ArchiveRestore`, `Copy`, `Trash2`). The disabled Delete button wraps in `<span>` so the Tooltip fires on hover. `canDelete` gates whether Delete is rendered at all.
- **Status badges and counts** appear next to the breadcrumb's current label via `useSetTitleBadge` called inside the page pattern (`EditPage` pushes `statusBadge`).
- **Lock state** (`LockIndicator` topbar widget): `Free` → pencil "Start editing"; `Mine` → check "Done editing" (countdown if expiring); `Other` → amber lock with holder name tooltip + admin take-over. `useIsReadOnly()` returns `true` for `Free` as well as `Other`/`Submitted`/`Conflicted` — fields are readonly by default until the user starts editing.
- `MineLockBanner` and `OtherLockBanner` are retired from `DraftBanners`. Conflict/Submitted/SentBack banners remain in `DraftBanners`.

### Sticky list headers
List pages (`ListPage` pattern) keep the filter zone and table column headers visible while scrolling:
- `--topbar-height: 4rem` is defined in `theme-defaults.scss` and used by `TopBar.module.scss`. Never hardcode `h-16` for the topbar.
- `ListPage` wraps its `filters` in a sticky div (`top: var(--topbar-height)`, `z-index: 10`, `bg: var(--color-tint-2)`). `useStickyOffset` (in `ListPage.hooks.ts`) measures the filter zone height with a `ResizeObserver` and writes `--list-filters-height` on the `ListPage` root element.
- In `globals.scss`, `.list-page .admin-table thead th` is sticky with `top: calc(var(--topbar-height) + var(--list-filters-height, 0px))` and `background: var(--color-tint-2)`. Scoped to `.list-page` so tables in modals and other contexts are unaffected.

### Page title ownership
The breadcrumb is the **only** title surface. Page patterns (`EditPage`, `ListPage`, `BoardPage`, `SettingsPage`) no longer render an in-content `<h1>` title. Pages call `useSetPageTitle(title)` to name the breadcrumb leaf.

### Typography rules (admin)
- Sentence case everywhere — no tracked-out capitals for labels or headings
- No single-word accent treatment in headlines (e.g. one word in a different color)
- No decorative eyebrow labels above content headings
- Muted secondary text: `text-sm text-[color:var(--color-muted)]`

### Document cards
The Documents list (`apps/admin/tickets/19-documents`) shows flat cards grouped by type instead of a table: 1px `var(--color-line)` border, white background, no shadow, hover tint only. A card is a single clickable surface; its overflow menu is the one allowed exception to "icon buttons, never a menu" because there is no topbar for list items. Documents are uploaded and edited in modals (`apps/admin/tickets/47-document-upload-modal`, `48-document-setup-modal`), not on a separate edit page; fields still autosave and the modal has no Save button.

### Mobile
Every admin screen must work at 360�390px with no sideways page scroll. Tables use `admin-table` (it scrolls inside its own box below 768px, and the sticky header is dropped there). A topbar that cannot fit its controls keeps only the primary ones and moves the rest into the page body below `md` (see `CalendarMobileToolbar`, `LunchMenuActions`). Check new screens at 390px before closing the ticket.

### What not to add
- No hex literals in component files — only `var(--color-*)` tokens
- No inline background gradients or decorative shadows on cards
- No white sidebar — ever
- No animations other than the table row hover and the Documents card hover (100ms background-tint transition)

## Commands

| Command | What it does |
|---|---|
| `pnpm install` | Install the workspace |
| `pnpm db:start` / `pnpm db:stop` | Local Supabase stack (Docker) |
| `pnpm db:reset` | Re-apply all migrations + seed locally |
| `pnpm db:test` | Run pgTAP tests |
| `pnpm db:types` | Regenerate `backend/types/database.types.ts` |
| `pnpm --filter <school> dev` / `pnpm --filter admin dev` | Run an app (`sunland` on port 3000, admin on 3001) |
| `pnpm -r typecheck` / `pnpm -r lint` / `pnpm -r test` | Quality gates; zero errors and zero warnings |

## Where this project overrides the handoff design docs

`sunland-website-project/` is reference only. These owner decisions supersede it:

| Handoff says | This project does |
|---|---|
| Plain React, no Payload, Supabase for Phase 2 | Same stack, but **no Phase 1**: DB-backed from day one. Payload may be reconsidered when several schools need it |
| Single `schema.sql`, repeated image columns, `text[]` sections, `jsonb data` | The redesigned schema in `docs/schema.md` |
| Edit in place, Save draft / Publish buttons, "Leave without saving?" dialog, localStorage autosave | **Autosave** (blur/drop/confirm) into a per-user **draft** with history; **Review & publish** screen with Undo and Restore |
| Anyone who can edit a section can publish | **Only school admins and platform admins publish.** Everyone else submits for approval |
| Page text editor | No editor: fixed copy lives in each school's own website. Year labels are set in Settings |
| Settings go live immediately | Settings are drafts too (admin-only) |
| Replacing a file keeps the same link | Files are immutable; Replace uploads a new file and re-points the row (applies on publish) |
| Concurrent editing unspecified | **One editor per school**, 15-minute inactivity lock, admin take-over, three-way merge or "conflicted" draft |
| Announcement expiry optional, no default | Optional, **defaults to publish date + 30 days** when left empty |
| Lunch week days auto-created by trigger | Created explicitly in the draft; completeness checked at publish (deferred constraint) |
| "Items missing photo descriptions" dashboard item | Dropped: alt text is required when the media row is created |
| Invites last 7 days | **24 hours** (Supabase email-link maximum); Resend always works |

## Commit convention

```
feat - <description> (<child-ticket-folder-name>)
fix - <description> (<child-ticket-folder-name>)
```

No brackets, no timestamp (project override of the global format). Use `git rebase`, never merge. At most 15 files per commit.

## Environments

Local (`supabase start`) → staging (own Supabase project + Cloudflare preview) → prod (manual promotion after staging passes). See `tickets/10-ops-environments`.
