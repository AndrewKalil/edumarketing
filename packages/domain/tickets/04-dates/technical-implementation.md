# Ticket 04 — Technical implementation

## Signatures
```ts
export const formatLongDate = (value: string | Date, timezone: string): string => { ... };    // "Thursday 12 November"
export const formatShortDate = (value: string | Date, timezone: string): string => { ... };   // "Thu 12 Nov"
export const formatTime = (value: string | Date, timezone: string): string => { ... };        // "3:00 pm"
export const formatDateRange = (range: DateRangeInput, timezone: string): string => { ... };
export const getSchoolToday = (now: Date, timezone: string): CalendarDate => { ... };         // { year, month, day }
export const getMondayOfWeek = (date: CalendarDate): CalendarDate => { ... };
export const toCalendarDate = (isoDate: string): CalendarDate => { ... };                     // parses 'YYYY-MM-DD' safely
export const calendarDateToString = (date: CalendarDate): string => { ... };
export const zonedDateToUtc = (date: CalendarDate, timezone: string): Date => { ... };        // midnight local → UTC
export const getSchoolYearLabelFor = (date: CalendarDate): string => { ... };                 // "2026–27"
```
`CalendarDate` is an interface in `dates.types.ts`. The "midnight in a zone → UTC" function is the one that needs care (find the offset with `Intl` parts at the target instant; iterate once to cross DST boundaries).

## Implementation notes
- Build a cached `Intl.DateTimeFormat` per (locale, timezone, options) in `dates.utils.ts` (formatters are expensive).
- `en-BS` may be missing in Node's ICU; `resolveLocale()` checks `Intl.DateTimeFormat.supportedLocalesOf` once and falls back to `en-GB`. The "3:00 pm" lowercase is done by formatting parts and lowercasing the `dayPeriod` part, not by regex on the whole string.
- No `Date` arithmetic with `setDate`; use calendar-date maths on `{year, month, day}` and convert at the edges.

## Golden cases (also asserted in pgTAP via `contracts/visibility-cases.json` for the shared ones)
| Case | Expectation |
|---|---|
| `2026-11-12T20:00:00Z` in `America/Nassau` | long "Thursday 12 November", time "3:00 pm" |
| `2026-11-12T04:30:00Z` in Nassau | local date is 11 Nov (day before UTC date) |
| 2026-11-01 (DST ends) and 2027-03-14 (DST starts) | `zonedDateToUtc(date, tz)` returns 04:00Z / 05:00Z correctly; "next midnight" is 23 or 25 hours later |
| `getMondayOfWeek(2026-11-22)` (Sunday) | 2026-11-16 |
| `getSchoolYearLabelFor(2026-07-31 / 08-01 / 2027-01-01)` | "2025–26" / "2026–27" / "2026–27" |
| Range same day | "Thu 12 Nov, 3:00 to 4:30 pm" |
| Range across days | "Thu 12 Nov to Fri 13 Nov" |
| All-day | "Thu 12 Nov" (no time) |
| Zone far from UTC | `Pacific/Auckland` shows the next calendar day vs UTC |
| Invalid input | `toCalendarDate("2026-13-45")` throws a typed error |

## Tests
Table-driven Vitest (`it.each`) over the cases above plus: round trip `calendarDateToString(toCalendarDate(x)) === x`; `getMondayOfWeek` is always isodow 1 and ≤ input; formatters are pure (same input, same output, no mutation of `Date`).
