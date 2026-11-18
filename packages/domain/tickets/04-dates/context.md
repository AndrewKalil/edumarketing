# Ticket 04 — Dates and times

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
All times are stored in UTC and shown in the **school's** timezone (America/Nassau for Sunland, which observes daylight saving). Display formats are fixed by the design system. One module owns that, so no component calls `toLocaleDateString` with ad-hoc options.

## What you will have at the end
- Formatters: `formatLongDate` ("Thursday 12 November"), `formatShortDate` ("Thu 12 Nov"), `formatTime` ("3:00 pm"), `formatDateRange`, `formatRelative` (admin: "2 hours ago", "Tue 17 Nov")
- Zone helpers: `getSchoolToday`, `getMondayOfWeek`, `toSchoolDateString`, `zonedDateToUtc` (midnight in a zone → UTC instant), `isSameSchoolDay`
- `getSchoolYearLabelFor(date)` (August–July, en-dash label) mirroring SQL `school_year_label_for`
- Golden DST tests shared with the SQL side

## What this builds on
Ticket 00.

## Key concepts
**`Intl.DateTimeFormat` only** (no moment/dayjs). Formats use `en-BS` with `en-GB` as a fallback when the runtime lacks it; the timezone comes from the school, never a constant.

**Calendar dates are not instants.** Term dates, lunch `weekStart` and `startsOn` are `YYYY-MM-DD` strings with no time zone. They are parsed as plain `{year, month, day}`, never `new Date("2026-11-16")` (UTC midnight, which is the previous evening in Nassau).

**Format table (design system §3.5).** Dates read "Thursday 12 November", "Thu 12 Nov", time "3:00 pm" (lowercase, no leading zero), ranges "Thu 12 Nov, 3:00 to 4:30 pm", all-day events show only the date; missing end shows only the start.

**Wording rule.** Use "to" in ranges, never an en dash; no ordinal suffixes. (Check §3.4–3.5 of the design system and follow it exactly where it differs from this summary.)

## Affected files
`packages/domain/src/dates/{dates.ts,dates.types.ts,dates.constants.ts,dates.utils.ts,dates.test.ts,index.ts}`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §3.4, §3.5
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4 (time rules; `src/lib/dates.ts` in the original)
- Backend `05-school-identity` (`school_year_label_for`), `07-calendar` (`event_is_past`)
