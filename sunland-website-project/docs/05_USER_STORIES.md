# 05. User stories

**Format:** `ID · Priority · Phase`.
- **P0:** required to finish that phase. **P1:** expected in that phase. **P2:** can follow later.
- **Phase 1:** Tier 1 public site, no backend. **Phase 2:** Tier 2 admin on Supabase.

Acceptance criteria are checkable statements. Design details live in `03_DESIGN_SPEC.md` (public layouts) and `07_DESIGN_SYSTEM.md` (states, edge cases, admin screens, roles, copy), technical details in `04_TECHNICAL_DESIGN.md`. **Every story also has to meet the definition of done in 07 §15**: all states, the edge cases listed in 07 §6 and §11, and the copy in 07 §13. Turn these stories into tickets in the owner's format, and keep the IDs for traceability.

**Personas:**

| Persona | Description |
|---|---|
| **Owner** | Andrew. Builds and runs the platform, and edits Tier 1 content. |
| **School admin** | The office manager or principal. |
| **Editor** | Edits most content. |
| **Section editor** | Limited to some sections, e.g. a coach (athletics) or the canteen (lunch). |
| **Parent** | On a phone, looking for dates, uniforms, book lists, lunch and forms. |
| **Prospective family** | Deciding whether to apply. |
| **Student** | Checks events, athletics and lunch. |

---

## Getting started (do this first)

**GS-01. Read and confirm** · P0 · 1
- Read `README.md` and docs 01–06, and skim `design-reference/*.html` in a browser at 1440px and 390px.
- Locate the owner's coding standards, `CLAUDE.md` and component system. If they are missing, **ask for them before writing code**.
- Reply with:
  1. a list of every conflict between this folder and the owner's standards, with how you propose to resolve each one
  2. the Phase 1 ticket list (from the stories below) in the owner's ticket format
  3. any questions that block Phase 1
- Then wait for approval.

**GS-02. Repository setup** · P0 · 1
- React + TypeScript project created per the owner's standards (Vite by default), with lint, format, test and type-check scripts.
- CI (GitHub Actions or the owner's choice) runs type-check, lint, unit tests and build on every PR.
- Cloudflare Pages project connected. Every PR gets a preview URL, and `main` deploys to production.
- `design-reference/assets/img/*` copied to `public/media/sunland/`. Fonts self-hosted from `design-reference/assets/fonts/` with `font-display: swap`, and the variable font preloaded.

---

## Epic A: Foundations (Phase 1)

**A-01. Design tokens** · P0 · 1
- Every token in design spec §2 (colours, type scale, spacing, layout, radii, shadows, breakpoints, motion) exists in the owner's token system.
- No hex value or font size is hard-coded in components outside the token definitions.

**A-02. Content model and validation** · P0 · 1
- `content-model.ts` types are in the codebase (adapted to the owner's conventions).
- The seed JSON is split into `content/sunland/*.json` (or kept as one file).
- A zod (or equivalent) schema validates content at build time. An invalid file fails the build with the file, path and reason.
- Keys starting with `_` are allowed and ignored.

**A-03. Data layer** · P0 · 1
- The `ContentSource` interface and `fileSource` implementation exist as described in technical design §2.1.
- Pages import only from the data layer.
- Visibility rules (technical design §4) are pure functions in `rules.ts`, with unit tests for:
  - draft hidden
  - past event excluded from upcoming
  - all-day event counted as upcoming until the end of its day in Nassau
  - announcement expiry
  - lunch current week, including the weekend rule
  - unconsented student hidden
- `VITE_CONTENT_SOURCE` switches source. Only `file` exists in Phase 1.

**A-04. Date and label helpers** · P0 · 1
- `formatDate` produces "Thursday 12 November", "Thu 12 Nov" and "3:00 pm" in the school time zone. Tests cover the DST change (March and November).
- The `personLabel` function follows the table in technical design §5.9, and `display_title` overrides it.
- `currentSchoolYear()` uses `school.current_school_year`, or derives the year from August to July.

**A-08. School theming** · P0 · 1
- `deriveTheme` (port of `design-reference/assets/theme.js`) lives in `src/theme/`, with unit tests for every fixture in 07 §16.6 and for `validateTheme`.
- The build injects `<style id="school-theme">` with the school's tokens into every page's `<head>`, before the stylesheet. No flash of wrong colours. `theme-color` meta and favicon come from the school.
- Stylesheets and components contain no brand hex values. stylelint `color-no-hex` is enabled with an allow-list for the fixed semantic colours.
- The wordmark (line 1 and 2) and crest come from `school`.
- Key pages pass a visual check under the Sunland, navy and red, and light-blue fixtures.

**A-05. Pre-rendering** · P0 · 1
- `npm run build` outputs static HTML for every public route, with full content visible when JavaScript is off.
- The client hydrates without hydration warnings.
- Time-sensitive sections (Coming up, lunch week) recompute on the client after hydration.

**A-06. Head tags, sitemap, robots** · P0 · 1
- Every route has a unique title and meta description, a canonical URL and Open Graph tags (default image: the school hero).
- `sitemap.xml` lists all public routes. `robots.txt` disallows `/admin`.
- Home includes `School` JSON-LD, emitted only for fields that are not placeholders.

**A-07. Scheduled rebuild** · P1 · 1
- A GitHub Actions cron triggers the Cloudflare deploy hook daily at 05:00 Nassau time.

---

## Epic B: Site shell (Phase 1)

**B-01. Header** · P0 · 1
- Green top bar (36px, not sticky), holding the phone, email and Facebook link from `school`.
- Sticky white masthead (88px; 72px at ≤960px) with crest, two-line wordmark, the menu and an "Admissions" button.
- The top bar scrolls away immediately. The masthead stays at the top. No JavaScript is used for this.
- The active section has the gold underline and a colour change.

**B-02. Dropdown menus** · P0 · 1
- The menu structure and dropdown items match `design-reference/home-drop.html` and design spec §3.3.
- Pointer users: opens on hover and on click. Closes on leave, on Escape and on a click outside.
- Keyboard users: Enter or Space toggles, arrow keys move, Escape closes and returns focus. `aria-expanded` stays in sync.
- No hover gap closes the panel by accident.

**B-03. Mobile menu** · P0 · 1
- At ≤960px a "Menu" button with an icon switches between ☰ and ✕. It opens the panel shown in `home-mobmenu.html`.
- Groups use `<details>`. Choosing a link closes the panel. Tap targets are at least 44px.

**B-04. Footer** · P0 · 1
- Matches design spec §3.20: crest and wordmark, address, phone and email, link columns, © current year, and the motto.

**B-05. Skip link, landmarks, focus** · P0 · 1
- "Skip to content" is the first focusable element.
- The page uses `header`, `nav` (with labels), `main` and `footer`.
- A 3px gold focus outline appears on every interactive element.

**B-06. 404 page** · P1 · 1
- Uses the site design, with links to Home, Calendar and Contact.

---

## Epic C: Public pages (Phase 1)

Each page matches its design spec §4 section and `design-reference/<page>.html` at 1440px and 390px, using seed content through the data layer.

**C-01. Home** · P0 · 1
- Sections, in order: hero with theme, quick links, intro, student leadership, principal's welcome, Life at Sunland mosaic, admissions teaser and "Coming up".
- "Coming up" shows the next 3 upcoming events. Events with `date_tbc` are excluded.
- If no student leaders are visible (consent not yet recorded), the student leadership section is **hidden entirely**. There is no empty heading.

**C-02. About** · P0 · 1
- Sections: page head with quote, wide photo, reasons, leadership grid (staff, in `sort_order`), history (year rows), principles.
- Anchors `#leadership`, `#history` and `#principles` scroll correctly under the sticky header (`scroll-margin-top`).

**C-03. Academics** · P0 · 1
- Sections: elementary school (5/7), high school (7/5, mirrored), courses table (from `courses`), school day (from `timetable` plus notes).
- If the student photo in the high school section is not cleared for consent, show the photo placeholder with its caption instead.

**C-04. Admissions** · P0 · 1
- Sections: page head with "Application form" (document of type `application_form`) and "Arrange a visit" (`/contact`), the numbered steps, a key dates box, what to bring, fees table and note, and a questions block.

**C-05. Stingers** · P0 · 1
- Sections: page head, hero photo with caption, honours, team boxes with hover photo (design spec §3.17), and joining a team with the permission form link.
- Teams without photos show no hover image.
- Hover: opacity fades 0 → 0.2 over 0.45s. On touch devices (`hover: none`) the photo stays at 0.12.

**C-06. Calendar** · P0 · 1
- Sections: term dates table, events grouped into month blocks in Nassau time, public holidays (category `holiday`), and a download button (document of type `calendar`).
- Past events in the current school year appear muted.
- `date_tbc` events are listed under `month_hint`, showing `date_text` in place of the date.
- The "April to June" grouping in the reference can be shown as separate months.

**C-07. Parent resources** · P0 · 1
- Uniform groups: 4/8 grid, 3:5 frames, rules rendered from markdown, the supplier note and the guide link.
- Book lists: by grade, in 3 columns.
- Lunch: price and allergy text, the term PDF and the current week's menu (Mon–Fri). A `no_lunch` day shows its note.
- Fees and payment methods, and the forms list.
- A document whose `file_path` is null renders as disabled text with "(coming soon)", not a broken link.

**C-08. Contact** · P0 · 1
- School details from `school`, a map embed if `map_embed_url` is set (otherwise the placeholder), and the form (see D-01).

**C-09. Markdown rendering** · P0 · 1
- One `Markdown` component renders `*_md` fields with the allowed elements only (technical design §9). Raw HTML is ignored.

**C-10. Images** · P0 · 1
- Every meaningful image has alt text from data. Team hover backgrounds use `alt=""`.
- `object-position` comes from `image_position`.
- Images below the fold use `loading="lazy"`. The hero uses `fetchpriority="high"`.
- Width and height or aspect-ratio are set so there is no layout shift.

**C-12. Empty and edge states** · P0 · 1
- Every section follows the matrix in 07 §6: optional sections are hidden when empty, and promised sections show an `EmptyNote` (07 §5.1) with the copy in 07 §13.1.
- Image fallbacks follow 07 §5.4 (`SmartImage` with `onError`). The fallback hero follows 07 §5.3.
- Each section is wrapped in an error boundary (07 §6.12).
- An **empty-school fixture** (a school row with no content) renders every page without errors. A Playwright test covers this and matches `design-reference/states/*-empty.html`.

**C-11. Placeholders** · P1 · 1
- In non-production builds, text containing `[...]` can be highlighted (a dev-only CSS class) so the owner can spot content still to confirm.
- In production it renders as plain text.

---

## Epic D: Contact and operations (Phase 1)

**D-01. Contact form** · P0 · 1
- Fields and topics as in design spec §3.19. Validation on the client and in the function. Errors are linked with `aria-describedby`.
- `POST /api/contact` (Cloudflare Pages Function) checks the honeypot, applies a rate limit and sends an email to `CONTACT_TO` with reply-to set to the sender.
- Success and error messages appear inline. The button is disabled while sending.

**D-02. Security headers** · P0 · 1
- A `_headers` file sets HSTS, a CSP (allowing self, fonts and the map embed origin), `X-Content-Type-Options`, `Referrer-Policy` and `frame-ancestors 'none'`.

**D-03. Quality gates** · P0 · 1
- Playwright end-to-end tests cover the sticky header, dropdown keyboard behaviour, the mobile menu and the contact form (mocked).
- axe checks show no serious or critical issues on any page.
- Lighthouse CI on mobile scores at least 90 in all categories for Home and Resources.

**D-04. Owner guide** · P0 · 1
- `docs/OWNER_GUIDE.md` covers:
  - how to edit each content file
  - how to add an image or PDF
  - how to preview (PR preview URL)
  - how to deploy
  - how to replace a placeholder
  - how to roll back a deploy

**D-05. Launch checklist** · P0 · 1
- Domain and DNS on Cloudflare, HTTPS working, email delivery tested.
- Every item in `06_OPEN_QUESTIONS.md` marked as launch-blocking is resolved or consciously deferred.
- Student consent confirmed.

**D-06. Privacy page** · P1 · 1
- A `/privacy` page from a template explains:
  - what the contact form collects and where it goes
  - how student photos are used, and the consent rule
  - who to contact to request removal

---

## Epic E: Supabase foundation (Phase 2)

**E-01. Projects and migrations** · P0 · 2
- Local and production Supabase projects exist (staging optional).
- `schema.sql` is split into migrations and applied by the CLI.
- `public_api` is exposed in the API settings. Generated types are committed.

**E-02. RLS tests** · P0 · 2
- Automated tests prove:
  - anon cannot read any base table, drafts or unconsented students
  - a member of school A cannot read or write school B
  - a section editor can only write their sections
  - only a school_admin can delete, change settings or manage members

**E-03. supabaseSource** · P0 · 2
- Implements `ContentSource` against `public_api` views and RPCs, mapping storage paths to public URLs.
- Switching `VITE_CONTENT_SOURCE=supabase` renders every page identically to the file source with imported data.

**E-04. Import script** · P0 · 2
- `scripts/import-content.ts` imports the Phase 1 content and media, idempotently (technical design §10.1).
- `date_tbc` events are skipped and reported.

**E-05. Keep-alive and backups** · P0 · 2
- A health ping runs every 3 days.
- A nightly DB dump and storage sync runs, with 30-day retention.
- A restore runbook exists and has been tested once.
- The public site still renders built content when Supabase is down.

**E-06. Custom SMTP** · P0 · 2
- Auth emails (invite, magic link, reset) are sent through the configured email service, using the school's name.

**E-07. Rebuild on publish** · P1 · 2
- Publishing or archiving any row triggers a debounced rebuild (at most one per 5 minutes) through the `trigger-rebuild` function.

---

## Epic F: Admin shell and accounts (Phase 2)

**F-01. Login** · P0 · 2
- `/admin/login` offers email and password, a magic link and a password reset.
- No public sign-up. A logged-in user without a membership sees "Ask your school admin for access".

**F-02. Invite and manage users** · P0 · 2
- A school admin invites by email, choosing the role and the sections for section editors.
- Users can be deactivated or reactivated, and roles changed.
- Users cannot remove their own admin role if they are the last admin.

**F-03. Admin layout** · P0 · 2
- Navigation shows only the sections the user can edit.
- The layout works at 390px. The school switcher appears only for multi-school users.
- The admin is lazy-loaded and `noindex`.

**F-04. Dashboard** · P1 · 2
- Shows the next 5 events, current drafts, this week's lunch status (published, draft or missing) and quick actions.

**F-05. Activity log** · P2 · 2
- A read-only list of who changed what and when, filterable by section.

---

## Epic G: Content editing (Phase 2)

All admin screens follow 07 §7–§12 and the reference screens in `design-reference/admin/`. Role-based navigation and dashboards follow 07 §9 (platform admin, school admin, editor, section editor).

Common to all editors (**G-00 · P0 · 2**):
- List view with search, a status filter, and drag-to-reorder where there is a `sort_order`.
- Form view with inline validation and an unsaved-changes warning.
- Actions: Save draft, Publish, Preview, Archive. Delete is available to school_admin only.
- Image fields: resize and strip EXIF in the browser (technical design §5.5), require alt text, set the focal point (click on the image to set `image_position`).
- Markdown fields: textarea with a toolbar and live preview.

**G-01. Events** · P0 · 2
- Fields as in the schema. The all-day toggle hides the time inputs.
- Times are entered in Nassau time and stored as UTC.
- The list shows Upcoming and Past tabs. "Past" is computed.

**G-02. Term dates** · P0 · 2
- CRUD per school year, and copy last year's terms with blank dates.

**G-03. Announcements** · P0 · 2
- Fields: title, slug (auto-generated from the title, editable), body, publish time (default now), optional expiry, pinned, image, link, attached document.
- Scheduling: a future `publish_at` shows the row as "Scheduled".
- **Share to Facebook** button on published announcements (technical design §6).

**G-04. Announcements public pages** · P0 · 2
- `/announcements` lists items with pinned first, then newest first.
- `/announcements/:slug` is the detail page.
- Home shows a pinned notice strip (design spec §4.9).
- The OG Pages Function serves correct preview tags for brand-new announcements.

**G-05. Lunch menus** · P0 · 2
- Week picker (Mondays only). A Mon–Fri grid with items: name, kind, special, price, dietary tags, optional image. "No lunch" toggle with a note.
- "Copy from previous week" calls `copy_lunch_week`. "Publish week".
- Warns if next week has no menu by Thursday (dashboard).

**G-06. Documents** · P0 · 2
- Upload a PDF (maximum 10 MB) with name, type, grade and school year.
- Replacing a file keeps the same document row, so links stay stable.
- Shows storage used.

**G-07. People** · P0 · 2
- Staff and students tabs. The role list depends on the category.
- Live label preview from role and gender. Optional display title override.
- For students:
  - `school_year` is required
  - "Parental consent recorded" checkbox with a note
  - Publish is disabled until consent is ticked (the DB enforces this too)

**G-08. Athletics** · P1 · 2
- Teams (name, groups, coach name or linked person, photo) and honours (year, title).

**G-09. Uniforms** · P1 · 2
- Groups with markdown rules and an ordered list of options (caption, image).

**G-10. Admissions** · P1 · 2
- Steps, key dates, fees and required documents, as orderable lists.

**G-11. Academics** · P1 · 2
- A course table editor (add or remove columns and rows, edit cells) and timetable rows.

**G-12. About** · P1 · 2
- Reasons, history items and principles.

**G-13. Page text** · P1 · 2
- Edit `page_content` blocks per page: heading, body, image, and simple `data` fields such as button labels, captions and the mosaic image list. Each block has a fixed schema per section key.
- New blocks cannot be created from the admin.

**G-14. School settings** · P0 · 2
- School admin only: contact details, office hours, Facebook URL, map embed, theme of the year, hero image and current school year.
- **Brand** card (07 §16.8): primary and accent colours with live preview, the adjustment notice, crest and wordmark. Save stores `theme_tokens`, triggers a rebuild, and re-themes the admin at once. Saving is blocked if `validateTheme` reports problems.
- The admin applies the selected school's `theme_tokens` as CSS variables on `:root`. Platform screens use a neutral platform theme.

**G-15. Form submissions** · P1 · 2
- A read-only list of contact messages (school_admin and editor), newest first, with a mark-as-handled toggle (add a `handled` column).

---

## Epic H: Preview (Phase 2)

**H-01. Preview in the real design** · P0 · 2
- "Preview" opens `/admin/preview/:table/:id`, rendering the public page that shows the row, with the draft merged in.
- A width switch offers 390px, 768px and 1440px.
- Preview never changes public data or caches.

---

## Epic I: Year rollover and platform (Phase 2)

**I-01. Start a new school year** · P1 · 2
- A guided action that:
  - sets `current_school_year`
  - archives last year's student leaders and book lists
  - copies terms with blank dates
  - prompts for the new theme and hero image
- A confirmation screen lists every change before it is applied.

**I-02. Add a second school** · P2 · 2
- The platform admin creates a school (name, slug, plan, colours, crest, first admin email).
- The public site resolves the school by hostname through `school_domains`.
- Brand colours from `schools` override tokens at runtime (CSS variables).

**I-03. Content export** · P1 · 2
- School admin downloads all content as JSON plus a ZIP of media. This is promised in the agreement.

**I-04. Staff training material** · P1 · 2
- Short markdown or PDF guide with screenshots: posting an announcement, sharing to Facebook, updating lunch, uploading a book list, adding an event.
