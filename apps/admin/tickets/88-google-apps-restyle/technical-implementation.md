# Technical implementation

Work in small commits by layer: tokens → shell → shared components → pages. No hex in components; new values become tokens.

## 1. Tokens
- Find `PLATFORM_ANTD_TOKENS` (imported in `apps/admin/src/App.tsx`) and set: `borderRadius: 8`, `borderRadiusLG: 16`, `controlHeight: 40`, `controlHeightSM: 32`. Add `components` overrides in `THEME`: `Button: { borderRadius: 8, borderRadiusSM: 8, borderRadiusLG: 8 }`, `Modal: { borderRadiusLG: 24 }`, `Segmented`/`Tag` left as is.
- `theme-defaults.scss`: add `--radius-sheet: 1rem`, `--radius-dialog: 1.5rem`, `--color-row-line` (a lighter line than `--color-line`, derived the same way), `--color-row-hover`, `--elevation-1` and `--elevation-2` (the two floating shadows). Values derive from existing tokens, not new brand colours.

## 2. Shell
- `AppShell/TopBar`: background `var(--color-tint-2)` (page background), no bottom border, breadcrumb separators as lucide `ChevronRight`, leaf 18px/500, parent crumbs 18px muted. Count badge: `rounded-full`, tint background, primary text, 12px/600. `SaveStatus`: lucide `CloudCheck` (or `Cloud` + `Check`). Plus button: 40px square with 8px corners with `--elevation-1`.
- `--topbar-height` unchanged (4rem).

## 3. Shared components
- `SheetList` (from 85) becomes the default container for list pages; `ListPage` and `BoardPage` render their content on it when given a `variant="sheet"` prop, then pages opt in.
- `CardSection`: add `variant="sheet"` (no border, `--radius-sheet`, 16px/600 heading without bottom border). Keep the old variant until every page has moved, then make sheet the default and delete the old one.
- `SortableList` rows: thin `--color-row-line` separators instead of bordered cards; `ListRowStatus` for exceptions; hover tools pattern (`opacity-0`, visible on `:hover`/`:focus-within`).
- `admin-table` in `globals.scss`: header text 13px/600 muted, 1px row lines in `--color-row-line`, row hover `--color-row-hover`; table sits on a sheet.
- Dialogs (`PersonDialog`, `DocumentSetupDialog`, `DocumentUploadDialog`, `NoteModal`, `SubmitModal`, `SendBackModal`, lunch drawer): 22px/500 title, 40px 8px-corner header icon buttons, right preview column on `var(--color-tint-2)` with `--radius-sheet`, footer note + Done.
- Filters: a `FilterChip` component (Dropdown trigger, 32px `rounded-lg`, outlined; selected tinted with `Check`) and a `SearchBar` (44px `rounded-full`, filled). Replace Selects used as filters on People, Documents, Events, Announcements.
- Mobile: floating add button (56px, 16px corners, `--elevation-2`) replaces the top-bar plus below `md`.

## 4. Pages
Move each page to the sheet look, one commit per area: Dashboard, Announcements, Events, Term dates, Lunch, Documents, Uniforms, People, Athletics, Admissions, About, Messages, Users, Settings, Activity, Review, Approvals, Conflicts, Year rollover, Profile, Schools (platform). Remove status tags that only restate the normal state.

## 5. Docs
`CLAUDE.md` → "Admin visual design standards": replace the Cards, Data tables and Page headers parts with the sheet, row, control, top bar and dialog rules above. Keep "Sidebar — always dark", "No hex literals", "Mobile". Update the `admin-design-system` memory pointer if it describes the old look.

## Checks
Typecheck and lint with zero warnings after each commit; click through every page at 1280px and 390px.

## Progress
- Done: tokens, top bar, `AddButton`, `PageLoader`, 8px buttons, `CardSection` `variant="sheet"`, `admin-table` row lines/hover on `--color-row-line` / `--color-row-hover`, `SortableList` `row` variant, shared `FilterChip` (`~components`, moved out of Courses; People division filter uses it), `SearchBar` (`~components`, 44px filled pill) and `FilterChip` on Documents (type, school year) with the Documents search on `SearchBar`, Courses search on `SearchBar`, Events category on `FilterChip` (top bar and mobile toolbar), 24px dialog corners and 22px title via `THEME`, shared `DialogDoneFooter` (note + Done) on the Person, Grade, Division, Team and Uniform option dialogs, floating mobile add button (`AddButton` is fixed bottom-right, 56px, 16px corners, `--elevation-2` below 768px; not checked in a browser), and on the Document edit dialog (Close became Done; setup mode keeps Back/Next).
- Pages on the sheet: Announcements, Users, Schools, Messages, Settings (six cards use `CardSection` `variant="sheet"`) (list pages via new `ListPage` `variant="sheet"`: white sheet, 16px corners, sticky table header turns white; no `SheetList` component exists, ticket 85 did not add one). Not checked in a browser. Other `ListPage` pages opt in with the same prop.
- Sheet is now the default: `CardSection` has one look (the `card` variant is deleted, so every page card, including the Profile, Event, Announcement, Admissions, Athletics, School detail, Create school and Year rollover cards, is a borderless 16px sheet) and `ListPage` defaults to `variant="sheet"` (Activity moved with it). Documents uses `variant="bare"` because its cards are their own surfaces. Term dates sit on a sheet with `row` lines. Not checked in a browser.
- Remaining pages moved: Dashboard cards and section tiles (borderless sheets, 8px quick-action buttons), Review, Approvals and Conflicts lists (borderless sheet, `--color-row-line` lines), Activity rows, Lunch day columns (only today keeps an outline). `SortableList` `plain` rows show the drag handle on hover, keyboard focus and always on touch screens (People, Lunch, Uniforms, Athletics, Repeater, Course categories). Not checked in a browser.
- Decided: the Lunch item drawer keeps its Save and Cancel footer (it writes one batch on Save, see `CLAUDE.md`), so no autosave note. The Document setup step has Back/Next and no preview column; the edit mode already has the note and Done. Nothing in Document setup shows a preview, so no grey column was added.
- Browser pass fixes: handles of `plain` rows sit in the page gutter from `md` up (they no longer leave a blank column) and show on hover, focus and touch; `CardSection` got `isFlush` for dialogs and `px-4` below `md`; "Published" no longer shows on People, Athletics and Documents; Team, Person and Honour rows and the Uniform groups and info strips lost their boxes; People list sits on a sheet; Activity filters stay in one row; the Lunch day header wraps on today; the Admissions application form name no longer collapses; Holiday events used a token that does not exist (`--color-primary-tint`) and were invisible, now `--color-accent-dark`; Platform top bar matches the page background; calendar chips use `--color-on-primary`; the relogin modal uses `mask.closable` (antd deprecation warning).
- Left: Announcements status filter (owner: leave alone for now); click-through at 1280px and 390px, which needs the running stack, so every `qa.md` item that describes how it looks is unticked.
