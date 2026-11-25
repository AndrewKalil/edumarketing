# Admin ticket 55 — Technical implementation

## Service: `apps/admin/src/services/people/`

| File | Content |
|---|---|
| `people.constants.ts` | `PEOPLE_TABLE = "people"`, `PEOPLE_QUERY_KEYS = { all, list(schoolId) }`, `enum PersonField { Honorific = "honorific", FullName = "full_name", Role = "role", Gender = "gender", Division = "division", DisplayTitle = "display_title", ImageMediaId = "image_media_id", SchoolYearId = "school_year_id", ShowOnSite = "show_on_site", ConsentRecordedAt = "consent_recorded_at", ConsentNote = "consent_note", SortOrder = "sort_order" }` |
| `people.types.ts` | `Person` (camelCase, derived from `Database["public"]["Tables"]["people"]["Row"]` via the same approach as `uniforms.types.ts`) |
| `people.ts` | `getPeople(schoolId)`: live rows of the school, archived included, ordered by `sort_order`. Use `executeQuery`, as `getUniformGroups` does |
| `index.ts` | barrel; add `export * from "./people"` to `services/index.ts` |

Components never talk to Supabase; they use `~services` and the draft hooks.

## Draft overlay

Follow `hooks/useLunchOverlay` and `UniformsPage/hooks/useUniformsPage.ts`: live rows from `getPeople` merged with my pending draft changes (creates, field updates, archives, sort order) into one effective list. Put the merge in `hooks/usePeopleOverlay/` (own folder: it has its own utils and types), returning `people: Person[]` already overlaid. Reuse `useAutosaveRow` / `useAutosaveList` for writes; do not add new write paths.

## Files (all under `apps/admin/src/pages/PeoplePage/`)

| File | Content |
|---|---|
| `PeoplePage.tsx` | Composes `ListPage`-style sticky zone + `PeopleList`; calls `useSetPageTitle("People")`, `useSetTitleBadge`; renders `PersonDialog` (ticket 56) |
| `PeoplePage.hooks.ts` or `hooks/` | `usePeoplePage`: reads URL params (`tab`, `year`, `consent`, `edit`, `focus`), derives `visiblePeople`, counts, issues, handlers `onTabChangeHandler`, `onYearChangeHandler`, `onToggleConsentFilterHandler`, `onAddPersonHandler`, `onReorderHandler`, `onToggleArchiveHandler`, `onOpenPersonHandler(id, focus?)`. More than one hook, so use a `hooks/` folder |
| `PeoplePage.constants.ts` | Copy object (`title`, `staffTab`, `studentsTab`, `addStaff = "Add staff member"`, `addStudent = "Add student leader"`, `needsConsent`, `noPhoto`, `hiddenOnSite`, `alsoPrincipal`, `notShownOnWebsite`, empty-state copy, `needConsentBadge(n)`), URL param names, `PeopleTab` enum |
| `PeoplePage.types.ts` | `PersonIssue`, `PersonIssueKind` enum, `PersonFocusField` enum |
| `PeoplePage.utils.ts` | `getPersonIssues(person, people)`, `filterPeople(people, { tab, yearId, needsConsentOnly })`, `getInitials(name)` |
| `PeopleFilters/` | Tabs (antd `Segmented`, matching Events), year `Select`, consent chip. Sticky wrapper uses the existing `useStickyOffset` pattern if `ListPage` is reused; otherwise copy its sticky div exactly (`top: var(--topbar-height)`, `z-index: 10`, `bg: var(--color-tint-2)`) |
| `PeopleList/` | `SortableList` (variant `plain`), `getHandleLabel = "Reorder {name}"`, `isDisabled` when read-only, previous year, or consent filter on |
| `PersonRow/` | One row (flat card, 1px `--color-line` border, white, hover tint, no shadow). Sub-parts as sibling folders: `PersonAvatar/` (photo or initials tile), `PersonIssueChips/`, `PersonStatusBadge/` (reuse the status badge component pattern from `AnnouncementStatusBadge`; add `PersonStatusBadge` under `components/` only if it will be reused by Athletics, otherwise keep local) |
| `PeopleEmptyState/` | Empty copy per tab |
| `PeopleAddButton/` | Icon-only plus with tooltip by tab (copy `UniformsAddGroupButton`) |

One component per file, named exports, `on[Action]Handler` + `useCallback`, SCSS Modules or Tailwind not both on one element, no hex colours (`var(--color-*)` only).

## Rules

- Issues: `Needs consent` only for students with `consentRecordedAt` null and not archived; `No photo` when `imageMediaId` null; `Hidden on website` when `showOnSite` false (staff); `Also marked principal` when `getDuplicatePrincipal(people, id)` is non-null (from domain 11).
- Status badge: Published / Draft / Archived from the overlay (a row with pending changes is Draft).
- Add: create a person in my draft with `category` from the tab, `fullName` `""`, student `schoolYearId` = selected year, `sortOrder` = max + 1, then open the modal for it. A person with an empty name is allowed in a draft; ticket 56 handles the required-name message and the Review screen blocks publishing it.
- Archive icon: `PopConfirmButton` is not needed (reversible), use a plain tooltip icon button; Restore replaces it for archived rows. Archived people show only under a "Show archived" control, which does not exist in v1: archived rows are hidden from both tabs, restored from the modal only if opened via the Review screen. Keep v1 simple: **hide archived rows**.
- Route registration: replace the People placeholder in the router and sidebar with `PeoplePage`; permission gate through `Can` / `usePermissions` for section `people` as other pages do.

## Commands

`pnpm -r typecheck` and `npx eslint --fix <each changed file>` (zero warnings). No tests (paused).
