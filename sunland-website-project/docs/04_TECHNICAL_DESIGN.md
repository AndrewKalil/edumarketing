# 04. Technical design

> **Precedence:** the owner's coding standards, `CLAUDE.md` and component system come first. This document says *what* the system must do and gives a reference architecture. Where it names a library or folder layout that conflicts with the owner's standards, follow the standards and note the difference in the PR description. If the standards are not in the repo, ask the owner for them before writing code.

---

## 1. Frontend standards (summary of expectations)

- **Stack:** plain React with TypeScript. Use Vite unless the owner's standards specify another bundler.
- **Components:** use the owner's component system. Where it already covers something described in `03_DESIGN_SPEC.md` (button, table, form field, etc.), configure or extend it. Do not create a parallel set.
- **Design tokens:** add them as tokens or CSS variables in the place the owner's system expects them (§2 of the design spec). `design-reference/assets/site.css` is the visual reference, not code to paste.
- **No school-specific values in components.** Names, colours, labels, contact details and copy come from the data layer.
- **Routing:** use the router the owner's standards prescribe, or React Router if they don't prescribe one. Routes:

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About us (anchors `#leadership`, `#history`, `#principles`) |
| `/academics` | Academics (`#courses`, `#day`) |
| `/admissions` | Admissions |
| `/athletics` | Stingers (`#honours`, `#teams`, `#join`) |
| `/calendar` | Calendar (`#terms`, `#events`, `#holidays`) |
| `/resources` | Parent resources (`#uniforms`, `#books`, `#lunch`, `#fees`, `#forms`) |
| `/contact` | Contact |
| `/announcements`, `/announcements/:slug` | Phase 2 |
| `/admin/*` | Phase 2 admin (client-only, not pre-rendered, `noindex`) |
| `*` | 404 page in the site design |

---

## 2. Architecture overview

```
                 ┌───────────────────────────────────────────────┐
 Phase 1         │ Git repo                                       │
                 │  src/ (React app)                              │
                 │  content/sunland/*.json  ← owner edits these    │
                 │  public/media/ (images, PDFs)                  │
                 └──────────────┬────────────────────────────────┘
                                │ push → Cloudflare Pages build
                                ▼
                 Static, pre-rendered HTML + JS on Cloudflare CDN
                 + Pages Function: POST /api/contact → email service

 Phase 2         Browser ──► Cloudflare Pages (public site + /admin)
                    │              │
                    │              └─ Pages Function: /announcements/:slug
                    │                 (injects Open Graph tags for Facebook)
                    ▼
                 Supabase: Postgres (+RLS) · Auth · Storage · Edge Functions
```

### 2.1 The data layer (the key seam)

All pages read content **only** through a data layer module. Pages never import JSON files or call Supabase directly.

```ts
// src/data/index.ts: the shape every page depends on
export interface ContentSource {
  getSchool(): Promise<School>;
  getUpcomingEvents(limit?: number): Promise<SchoolEvent[]>;
  getEvents(range?: { from?: Date; to?: Date }): Promise<SchoolEvent[]>;
  getTerms(schoolYear?: string): Promise<Term[]>;
  getAnnouncements(opts?: { pinnedOnly?: boolean; limit?: number }): Promise<Announcement[]>;
  getAnnouncement(slug: string): Promise<Announcement | null>;
  getCurrentLunchWeek(): Promise<LunchWeekFull | null>;
  getDocuments(filter?: { type?: DocumentType; grade?: string }): Promise<SchoolDocument[]>;
  getPeople(filter: { category: 'staff' | 'student'; schoolYear?: string }): Promise<Person[]>;
  getTeams(): Promise<Team[]>;
  getHonours(): Promise<Honour[]>;
  getUniformGroups(): Promise<UniformGroupFull[]>;
  getAdmissions(): Promise<AdmissionsContent>;   // steps, dates, fees, required documents
  getCourses(): Promise<CourseTable>;
  getTimetable(): Promise<TimetableRow[]>;
  getAboutContent(): Promise<AboutContent>;      // reasons, history, principles
  getPageContent(pageKey: string): Promise<Record<string, PageSection>>;
}
```

- **Phase 1:** `fileSource` implements this by reading `content/<school-slug>/*.json` (bundled at build time) and applying the same visibility rules the database will (published only, not expired, sorted).
- **Phase 2:** `supabaseSource` implements the same interface using the public views/RPCs in §5.4.
- **Selected by environment:** `VITE_CONTENT_SOURCE=file|supabase`.
- **Shared types:** the types come from `content/content-model.ts`. Keep it in sync with `supabase/schema.sql`. In Phase 2, generate DB types with `supabase gen types typescript` and map them to these domain types inside `supabaseSource` only.
- **Tests:** write the visibility rules (§4) once, as pure functions in `src/data/rules.ts`, and unit-test them. Both sources use them. In Phase 2 the DB views enforce the same rules, and the client functions act as a second guard.

### 2.2 Data fetching in components

Use whatever the owner's standards use for async data (for example TanStack Query or a custom hook). For pre-rendering, the page's data must be available synchronously at render time:
- **Phase 1:** content is bundled, so `fileSource` can also expose sync getters, or data is loaded in a route loader before render.
- **Phase 2:** public pages fetch on the client after hydration. The pre-rendered HTML contains the content as of the last build (see §3), and the client then refreshes it.

---

## 3. Pre-rendering and SEO

A client-only React app sends an empty `<div id="root">`. Google handles that badly and Facebook not at all. So:

- **Pre-render every public route to static HTML at build time.** Options, in order of preference (follow the owner's standards if they pick one):
  1. **Vite SSG:** `vite-react-ssg`, or a small custom script that uses `react-dom/server` `renderToString` per route and writes `dist/<route>/index.html`.
  2. React Router's prerender option (if the owner uses React Router v7 in framework mode).
  3. A headless-browser snapshot step (e.g. Playwright in the build). This is the last resort.
- **Hydrate** with `hydrateRoot` on the client.
- **Per-route head tags:** title, meta description, canonical, Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) and Twitter card. Use the head manager in the owner's standards, or `react-helmet-async`, which is SSR-safe.
  - Title format: `Page name | Sunland Baptist Academy`. Home uses `Sunland Baptist Academy | Freeport, Grand Bahama`.
- **Generated at build:** `sitemap.xml` and `robots.txt` (disallow `/admin`).
- **Structured data on Home:** JSON-LD `School` with name, address, telephone and url, once the placeholders are confirmed.
- **Time-sensitive content** (upcoming events, current lunch week): pre-rendered HTML can be stale between builds. Recompute on the client after hydration with the same rule functions.
  - In Phase 1, a **scheduled daily rebuild** keeps the HTML fresh: a Cloudflare Pages deploy hook triggered by a GitHub Actions cron at 05:00 America/Nassau.
- **Phase 2 rebuilds:** publishing in the admin calls the deploy hook from an Edge Function, debounced to one rebuild per 5 minutes, so the static HTML catches up. Until then the client shows live data after hydration.

---

## 4. Visibility and time rules

All times are stored in UTC (`timestamptz`). All display, grouping and "today" logic uses **America/Nassau** (Eastern, observes DST). The time zone comes from `schools.timezone`; never hard-code it.

| Content | Visible publicly when |
|---|---|
| Any row | `status = 'published'` (and `published_at <= now()` if set) |
| Event | Not `hidden`. **Upcoming** = `coalesce(ends_at, starts_at) >= now()`. **Expired** is the opposite and is computed, never stored. Past events stay on the Calendar page for the current school year (shown muted) but never appear in "Coming up". |
| All-day event | `starts_at` holds the date at 00:00 Nassau time. It counts as upcoming until the end of that day (or of its `ends_at` day). |
| Announcement | `publish_at <= now()` and (`expires_at is null` or `expires_at > now()`). Pinned announcements come first, then newest `publish_at` first. |
| Lunch week | The **current week** is the published week whose `week_start` is the Monday of the current Nassau week. On Saturday and Sunday, show the *next* week if published, otherwise the past week labelled "Last week's menu". |
| Person (student) | Published, `show_on_site`, `consent_recorded = true`, `school_year` = the school's current year. |
| Person (staff) | Published and `show_on_site`. |
| Document | Published. The current-year filter applies where `school_year` is set. |

- **Current school year:** derived as August to July (e.g. `2026–27`). Add a `current_school_year` setting on `schools` to override it.
- **Date formats** (design spec §6): "Thursday 12 November", "Thu 12 Nov", "3:00 pm". Use `Intl.DateTimeFormat('en-BS', { timeZone })`, falling back to `en-GB`. Put a single `formatDate` helper in `src/lib/dates.ts`, with tests that cover DST.

---

## 5. Phase 2: Supabase

### 5.1 Projects and environments

| Environment | Supabase project | Frontend |
|---|---|---|
| Local | `supabase start` (Docker) | `vite dev` |
| Staging | `sunland-staging` (free) | Cloudflare Pages preview branch |
| Production | `sunland-prod` (free; upgrade to Pro when funded) | Cloudflare Pages production |

- **Migrations:** schema changes go through `supabase/migrations/*.sql` via the Supabase CLI. Start from `supabase/schema.sql` in this folder and split it as the owner's standards require.
- **Free plan limit:** the free plan allows 2 active projects. If that becomes a constraint, use local plus production only.

### 5.2 Multi-tenancy

- Every content table has `school_id uuid not null references schools(id)`.
- **Public site:**
  - Phase 2, single school: `VITE_SCHOOL_SLUG`.
  - Later, several schools: resolve the school from the request hostname. A `school_domains` table maps hostname to school and is read by the Pages Function or at build time.
- **Admin:** the logged-in user's school(s) come from `school_members`. A user who belongs to more than one school picks one.

### 5.3 Auth and roles

- Supabase Auth with **email + password** and **magic link**. No public sign-up: users are invited by a school admin (`auth.admin.inviteUserByEmail` via an Edge Function that checks the caller is a `school_admin`).
- **Roles** (stored in `school_members.role`):

| Role | Can do |
|---|---|
| `school_admin` | Everything for their school, including users, school settings and publishing |
| `editor` | Create, edit, publish and archive all content. No users or settings. |
| `section_editor` | Same as editor, but only for the sections listed in `school_members.sections` (e.g. `{lunch,events}`) |
| platform admin (`platform_admins` table) | Andrew. All schools, creating schools, support. |

- **Section keys:** `events`, `terms`, `announcements`, `lunch`, `documents`, `people`, `athletics` (teams, honours), `uniforms`, `admissions` (steps, dates, fees, required docs), `academics` (courses, timetable), `about` (reasons, history, principles), `pages` (page_content).
- **Activity:** every write records `created_by` / `updated_by` (set by trigger from `auth.uid()`), and a row is added to `activity_log`.

### 5.4 Row-level security

RLS is enabled on **every** table. Helper functions (security definer, stable):

- `is_platform_admin()`
- `is_member(school uuid)`: active membership in that school
- `has_role(school uuid, roles text[])`
- `can_edit(school uuid, section text)`: school_admin or editor, or section_editor with that section

**Policies:**
- **Anonymous (`anon`):** no direct table access. Public reads go through **views** in a `public_api` schema (or `security_invoker = false` views owned by a restricted role) that apply the §4 rules, plus RPCs where parameters are needed (`get_current_lunch_week(school_slug)`, `get_upcoming_events(school_slug, n)`).
  - This guarantees drafts and unconsented students never leak, even if the client is wrong.
- **Authenticated members:** `select` all rows (including drafts) for their school(s). `insert`/`update`/`delete` where `can_edit(school_id, '<section>')`.
- **Users and settings:** only `school_admin` can change `schools` and `school_members` for their school.
- **Platform admins:** full access.
- **Never ship the service-role key to the browser.** It is used only in Edge Functions and CI.

`schema.sql` contains these helpers, an example policy set for `events`, and a generator block for applying the same pattern to the other tables.

### 5.5 Storage

- **Buckets:**
  - `images`: public read; write by members with edit rights
  - `documents`: public read for published files
- **Paths:** `{school_id}/{table}/{uuid}-{slugified-filename}`. Storage policies check the first path segment against `can_edit`.
- **Alt text:** stored in the DB as `image_alt`, never in Storage metadata. The admin requires it whenever an image is set.
- **No image transformations on the free plan.** The admin resizes **in the browser** before upload:
  - longest side 2000px (portraits 1200px), WebP at quality 0.82, JPEG fallback
  - EXIF stripped, which removes GPS data from phone photos (important for photos of children)
  - use canvas or a small library such as `browser-image-compression`
- **Documents:** PDF only by default. Maximum 10 MB. Validate MIME type and size both client-side and in the storage policy.
- **Responsive images:** with no on-the-fly transforms, upload two sizes (`-1200.webp`, `-2000.webp`) and use `srcset`, or accept a single 2000px image with `loading="lazy"`. Two sizes is preferred for heroes and mosaic images.

### 5.6 Edge Functions

| Function | Purpose |
|---|---|
| `invite-user` | School admin invites an editor (checks role, calls the admin API, inserts `school_members`) |
| `contact` | Phase 2 version of the contact form: validate, honeypot, rate-limit, insert `form_submissions`, send email |
| `trigger-rebuild` | Called after publish (DB webhook or from the admin). Debounces and calls the Cloudflare deploy hook. |
| `health` | Lightweight query used by the keep-alive job (§7) |

### 5.7 Draft, preview, publish

- `status`: `draft` → `published` → `archived`. Publishing sets `published_at = now()` if it is empty.
- **Editing a published row** edits it in place. There is no separate draft copy of published rows, which keeps the scope small.
  - The admin shows "Unpublished changes" only for rows in `draft`.
  - If the owner wants versioning later, add a `revisions` table. Not in scope now.
- **Preview:** `/admin/preview/:table/:id` renders the **real public page component** with that row merged into the data. It uses an authenticated `supabaseSource` that can read drafts. A width switch offers 390px, 768px and 1440px (an iframe at each width).
- **Archive** hides the row from the site but keeps it.
- **Delete** is allowed for `school_admin` only, with a confirmation step.

### 5.8 Lunch helpers

- `lunch_weeks.week_start` must be a Monday (check constraint `extract(isodow from week_start) = 1`), and is unique per school.
- A trigger creates 5 `lunch_days` rows when a week is inserted.
- `copy_lunch_week(source_week_id, target_week_start)` copies days and items into a new **draft** week and records `copied_from_week_id`. It fails if the target week exists.

### 5.9 People labels

Roles are stored neutrally and the label is derived:

| role | gender = female | gender = male | other or unset |
|---|---|---|---|
| `senior_master` | Senior mistress | Senior master | Senior teacher |
| `head_prefect` | Head girl | Head boy | Head prefect |
| `deputy_head_prefect` | Deputy head girl | Deputy head boy | Deputy head prefect |
| `prefect` | Prefect | Prefect | Prefect |
| `principal`, `vice_principal`, `lead_teacher`, `teacher`, `coach`, `office` | Principal, Vice principal, Lead teacher … |

- `display_title`, if set, overrides the derived label (e.g. "Lead teacher, Grades 4 to 6").
- The label function lives in `src/lib/people.ts` and is unit-tested.

---

## 6. Facebook share (Phase 2)

- **The admin button:** "Share to Facebook" on a published announcement opens `https://www.facebook.com/sharer/sharer.php?u=<announcement URL>` in a popup. Staff pick the school Page as the identity in Facebook's dialog and post. No API, app review or tokens are needed.
- **Facebook reads Open Graph tags from the server**, so `/announcements/:slug` must return HTML with the right tags even for a brand-new announcement that is not in the last static build. Use a **Cloudflare Pages Function** on `functions/announcements/[slug].ts`:
  1. Fetch the announcement from the Supabase public view (anon key).
  2. Fetch the static `dist/announcements/_template/index.html` (or the SPA shell).
  3. Use `HTMLRewriter` to set `<title>`, `og:title`, `og:description` (first 160 characters of plain-text `description_md`), `og:image` (announcement image or the school default), `og:url` and `og:type=article`. Optionally inline the rendered body for SEO.
  4. Return it with `Cache-Control: public, max-age=300`.
  5. If the announcement is not found or not visible, return a 404 page.
- **Instructions in the admin:** after editing an announcement that was already shared, use Facebook's Sharing Debugger to refresh the preview.

---

## 7. Free-tier risks and mitigations

| Risk (Supabase free) | Mitigation |
|---|---|
| **Project pauses after 7 days of inactivity** | GitHub Actions cron every 3 days calls the `health` Edge Function, which runs a small select. **The public site must not break if the DB is paused:** pre-rendered HTML still shows the last-built content, and client refresh errors are swallowed quietly (keep showing the built content, log to console). Pro plan is the real fix; recommend upgrading once Tier 2 is paid. |
| **No automated backups** | A GitHub Actions nightly job runs `supabase db dump` (schema + data) and syncs both Storage buckets via the Storage API. Encrypted artifacts are kept 30 days, or pushed to a private repo / Cloudflare R2 (free 10 GB). Document a restore drill in `docs/runbooks/restore.md`. |
| **500 MB database / 1 GB storage / 5 GB egress** | Client-side image resize (§5.5). PDFs limited to 10 MB. The admin shows storage used (sum of `file_size`). Old school years can be archived. Images are served via the Cloudflare cache where possible. |
| **No image transformations** | Resize in the browser and upload multiple sizes (§5.5). |
| **Auth emails rate-limited on the built-in SMTP** | Configure a custom SMTP (the same email service as the contact form) before inviting users. |

**Cloudflare Pages free:** 500 builds/month and unlimited bandwidth. The daily rebuild and publish rebuilds stay well under the limit thanks to debouncing.

---

## 7b. Theming (multi-tenant colours)

- **Every colour comes from the school** (`07_DESIGN_SYSTEM.md` §16). `schools.brand_primary` (required) and `brand_accent` (optional) go into `deriveTheme()`, along with `theme_overrides` (platform only).
- **Generated on save:** the full token set is stored in `schools.theme_tokens` when the brand is saved, and saving triggers a rebuild.
- **Build:** each pre-rendered page gets an inline `<style id="school-theme">:root{…}</style>` in its `<head>`. In Phase 1 the build derives the tokens itself from the content file.
- **Admin:** sets the variables on `:root` at runtime from the selected school's tokens.
- **Share images and emails** also read `theme_tokens`.
- **Never** hard-code a brand hex value. Lint enforces this.

## 8. Contact form

- **Fields:** name, email, phone (optional), topic (Admissions / Fees and payment / Athletics / Something else), message. Plus a hidden honeypot field `company`.
- **Phase 1:** a Cloudflare Pages Function `functions/api/contact.ts`:
  - validates (zod or the owner's validator)
  - rejects if the honeypot is filled (return 200 silently)
  - rate-limits by IP: 5/hour using a Cloudflare KV counter, or Cloudflare Turnstile (free) if spam appears
  - sends via an email API (e.g. Resend or Postmark free tier; the owner chooses) to the school's email, with `reply-to` set to the sender
- **Phase 2:** the same, but it also inserts into `form_submissions`. The admin lists submissions read-only (school_admin and editors).
- **The page states:** "We reply to messages within two school days." Show success and error states in the page; never use `alert()`.
- **Secrets:** `EMAIL_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` as Cloudflare environment secrets.

---

## 9. Markdown and rich text

- **Long text fields** (`*_md`) are Markdown. Allowed: paragraphs, bold, italic, links, bulleted and numbered lists, `###` and `####` headings. No raw HTML, images or tables.
- **Render** with `react-markdown` (or the owner's choice) with `skipHtml` and a whitelist of elements. Links to other domains get `rel="noopener noreferrer"` and open in the same tab, except PDFs.
- **Admin editor:** a plain textarea with a small toolbar (bold, italic, link, list) and a live preview. No WYSIWYG library.

---

## 10. Phase 1 content files

```
content/
  sunland/
    school.json            # = schools row
    events.json
    terms.json
    announcements.json     # empty in Phase 1
    lunch.json             # weeks with days and items nested
    documents.json
    people.json
    teams.json
    honours.json
    uniforms.json          # groups with options nested
    admissions.json        # steps, dates, fees, requiredDocuments
    courses.json
    timetable.json
    about.json             # reasons, history, principles
    page-content.json      # keyed by page_key → section_key
public/media/sunland/       # images and PDFs referenced by path
```

- **Seed data:** this folder ships `content/sunland-seed.json` with everything in one file. Split it into the files above, or keep one file if the owner prefers.
- **Validation:** a zod schema (generated from or matching `content-model.ts`) validates content **at build time**. A typo fails the build with a clear message instead of breaking a page.
- **Image paths:** relative (`/media/sunland/hero-ggya.jpg`). In Phase 2 they become Storage paths, and `supabaseSource` turns them into public URLs.

### 10.1 Migration script (Phase 1 → Phase 2)

`scripts/import-content.ts` (run with `tsx`, using the service-role key locally):
1. Upsert the `schools` row by slug.
2. For each collection, insert rows with `school_id` and `status='published'`. Keep the IDs from JSON, which are UUIDs, so re-running is idempotent.
3. Upload every referenced file in `public/media/<slug>/` to Storage and rewrite paths.
4. Print a summary, and exit non-zero on any validation failure.

---

## 11. Admin app (Phase 2)

- Lives in the same React app under `/admin`, lazy-loaded so public pages don't ship admin code. Not pre-rendered. `noindex`.
- Uses the owner's component system. It does **not** need to follow the public site's visual design beyond using the brand colour and Open Sans.
- **Screens:**
  - Login
  - Dashboard: what's coming up, drafts, quick actions ("Add event", "Post announcement", "This week's lunch")
  - One list + form per content type
  - Lunch week editor: a Monday–Friday grid with item rows, "Copy from last week" and "Mark no lunch"
  - Documents library
  - People (with consent checkbox and a gendered label preview)
  - School settings
  - Users (school_admin)
  - Form submissions
  - Activity log
- **List screens:** search, filters by status, drag-to-reorder where `sort_order` matters (people, teams, uniform options, steps, reasons).
- **Forms:**
  - inline validation
  - required alt text when an image is set
  - "Save draft", "Publish", "Preview" and "Archive" actions
  - unsaved-changes warning
- **Mobile:** staff will use phones. Every admin screen must work at 390px.

---

## 12. Quality gates

- **Static checks:** TypeScript strict, plus the owner's lint and format rules.
- **Unit tests:** visibility rules, date formatting (including DST), people labels, lunch current-week logic, markdown sanitising.
- **Component and page tests:** in the owner's preferred tool. Render each page with seed data, and snapshot or assert on its key content.
- **End-to-end (Playwright):**
  - sticky header and top bar scroll-away
  - dropdown keyboard behaviour
  - mobile menu
  - contact form happy path (function mocked)
  - Phase 2: login, create event, publish, appears on site
- **Accessibility:** axe checks in end-to-end tests on every page. No serious or critical violations.
- **Lighthouse CI** on Home and Resources (mobile): at least 90 in every category.
- **RLS tests** (Phase 2): SQL tests (pgTAP or plain scripts) proving that:
  - anon can't read drafts or unconsented students
  - an editor of school A can't read or write school B
  - a section_editor can't edit other sections

---

## 13. Environment variables

| Name | Where | Phase |
|---|---|---|
| `VITE_CONTENT_SOURCE` | build | 1, 2 |
| `VITE_SCHOOL_SLUG` | build | 1, 2 |
| `VITE_SITE_URL` | build | 1, 2 |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | build | 2 |
| `SUPABASE_SERVICE_ROLE_KEY` | Edge Functions / CI only | 2 |
| `EMAIL_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | Pages Function / Edge Function secrets | 1, 2 |
| `CF_DEPLOY_HOOK_URL` | GitHub Actions / Edge Function secret | 1, 2 |
