# Ticket 08 — Technical implementation

```ts
export const buildPublicSnapshot = (input: BuildPublicSnapshotInput): PublicSnapshot => {
  const { tables, changes, context } = input;                    // tables: Record<TableName, Row[]> as read by the admin (live)
  const effective = mapValues(tables, (rows, tableName) => applyDraftChanges({ liveRows: rows, changes, tableName }));
  const media = indexBy(effective.media, "id");
  return {
    school: toPublicSchool(effective, media),
    events: effective.events.filter(isPublicEvent(context)).map(withMedia(media, "imageMediaId")).map(withIsPast(context)),
    announcements: effective.announcements.filter(isAnnouncementVisibleRow(context)).map(...),
    people: effective.people.filter(isPersonVisibleRow(effective.schoolYears)).map(...),
    lunch: pickCurrentLunchWeek(...) /* + nested days and items */,
    // terms, documents, teams, honours, uniforms, admissions*, courses grid, timetable, about*, pageSections (+items, definitions)
  };
};
```
One `to…` mapper per data set, each in `snapshot.utils.ts` (or its own file once it passes ~50 lines). Shape types are `PublicSnapshot` fields typed with the `Public*` row types from ticket 01, so a view change that alters a column fails typechecking here.

## Contract test
`scripts/capture-public-api.ts` (run in CI after `db reset`) queries every `public_api` view and RPC as `anon` for the seed school and writes `contracts/public-api-seed.json`. The test:
1. loads the seed rows as the admin would read them (a second capture `contracts/admin-rows-seed.json` taken as the school admin)
2. runs `buildPublicSnapshot` with no changes
3. deep-equals the snapshot to the captured public output (ignoring key order and the fields listed in an explicit `IGNORED_FIELDS` constant)

CI regenerates both fixtures and fails on drift.

## Tests
- Contract test above
- A draft that changes an event title shows in the snapshot, not in the live capture
- A draft that archives a team removes it from the snapshot
- A draft-created student without consent does **not** appear (rule applied after overlay)
- A draft-created announcement with a future `publishAt` is absent from `announcements` but flagged in a separate `scheduled` list for preview messages
- Lunch week selection for weekday/weekend (reuses ticket 02 contract cases)

## Preview table map (used by the edge function and by tests)
```ts
// previewTables.constants.ts: public path → live tables the page needs (always plus: schools, school_profiles, school_branding, school_years, media, page_sections, page_section_items)
export const PREVIEW_TABLES_BY_PAGE: Record<PublicPath, TableName[]> = {
  "/": ["events", "announcements", "people", "page_sections", "page_section_items"],
  "/about": ["about_reasons", "history_items", "principles", "people"],
  "/academics": ["course_levels", "course_subjects", "course_cells", "timetable_slots"],
  "/admissions": ["admission_steps", "admission_dates", "fees", "required_documents", "documents"],
  "/athletics": ["teams", "honours", "people", "documents"],
  "/calendar": ["terms", "events"],
  "/resources": ["documents", "lunch_weeks", "lunch_days", "lunch_items", "uniform_groups", "uniform_options"],
  "/contact": [],
  "/announcements": ["announcements", "documents"],
};
export const getPreviewTables = (path: string): TableName[] => { /* normalise (strip query/hash, /announcements/:slug → /announcements); throw UnknownPreviewPath */ };
```
Tests: every public route has an entry; every table listed exists in the registry (`editable_tables`) or is a reference table; an unknown path throws; the union of tables for all pages covers every table `buildPublicSnapshot` reads (guards against a page silently missing data in preview).

## Deno portability test
A CI step runs the snapshot contract test under Deno (`deno test` with the import map / bundle used by the edge function), so a change that breaks Deno compatibility (a Node-only import) fails in this package, not at deploy time.
