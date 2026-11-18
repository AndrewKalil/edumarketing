# Ticket 02 — Technical implementation

## Module
```
src/visibility/
  visibility.ts            # exported rule functions
  visibility.types.ts      # VisibilityContext { now: Date; timezone: string }, LunchWeekPick
  visibility.constants.ts  # WEEKEND_ISODOW_START = 6, LunchWeekLabel enum
  visibility.utils.ts      # compareByStartsAt, comparePinned...
  visibility.test.ts       # contract cases + edge cases
  index.ts
```

## Signatures
```ts
export const isEventPast = (event: Pick<PublicEvent, "startsAt" | "endsAt" | "isAllDay">, context: VisibilityContext): boolean => { ... };
export const isAnnouncementVisible = (announcement: Pick<Announcement, "publishAt" | "expiresAt" | "archivedAt">, context: VisibilityContext): boolean => { ... };
export const getAnnouncementStatus = (announcement: ..., context): AnnouncementStatus => { ... };   // enum: Archived | Scheduled | Expired | Live
export const isPersonVisible = (person: ..., currentSchoolYearId: string | null): boolean => { ... };
export const pickCurrentLunchWeek = <TWeek extends { weekStart: string }>(weeks: TWeek[], context: VisibilityContext): LunchWeekPick<TWeek> | null => { ... };
export const sortAnnouncements = (a: ..., b: ...): number => { ... };   // pinned desc, then publishAt desc
export const sortEvents = (a: ..., b: ...): number => { ... };          // startsAt asc
```
Dates for lunch (`weekStart: 'YYYY-MM-DD'`) are calendar dates, compared as strings after converting `now` to the school's local date through `src/dates` (ticket 04); never `new Date('2026-11-16')` (that is UTC midnight).

## Contract fixture shape (`contracts/visibility-cases.json`)
```json
[
  { "rule": "event_is_past", "name": "all-day yesterday in Nassau is past",
    "timezone": "America/Nassau", "now": "2026-11-17T03:00:00Z",
    "input": { "startsAt": "2026-11-16T05:00:00Z", "endsAt": null, "isAllDay": true }, "expected": true },
  { "rule": "lunch_week", "name": "Saturday picks next week when published",
    "timezone": "America/Nassau", "now": "2026-11-21T15:00:00Z",
    "input": { "weekStarts": ["2026-11-16", "2026-11-23"] }, "expected": { "label": "next", "weekStart": "2026-11-23" } }
]
```
Cover at minimum: all-day today/yesterday/tomorrow; timed event ending 1 minute ago / in 1 minute; DST transition days (2027-03-14 and 2026-11-01 in America/Nassau); a timezone far from UTC (`Pacific/Auckland`) where the local date differs from the UTC date; announcement exactly at `publishAt` and exactly at `expiresAt`; student with/without consent, current/other year, hidden; weekend lunch cases (Sat with next published, Sat with only current, Sun with nothing → null).

## pgTAP generator
`scripts/gen-visibility-pgtap.ts` reads the JSON and emits, for each case, a `select is(<sql expression>, <expected>, '<name>')`: for example `event_is_past(...)` from ticket 07, `public_api.get_current_lunch_week` fixtures built in a transaction, `public_api.announcements` visibility with `set local` clock via a `now()`-override helper (`tests.freeze_time('...')` implemented by overriding `now()` through a `pg_catalog` search_path shim in the test schema). Output file is committed; `pnpm gen:contracts && git diff --exit-code` runs in CI.

## Tests
Vitest runs every JSON case plus property-style checks: sorting is stable and total; `getAnnouncementStatus` is exactly one of four values; adding a day to `now` never makes a past event upcoming.
