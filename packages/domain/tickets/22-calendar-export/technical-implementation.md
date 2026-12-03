# Domain 22 — Technical implementation

## Files (`packages/domain/src/calendar/`)
| File | Holds |
|---|---|
| `calendarExport.ts` | `getYearRange`, `buildCalendarEntries`, `buildMonthGrids` |
| `calendarExport.types.ts` | Types below |
| `ics/ics.ts` | `buildIcsCalendar` |
| `ics/ics.utils.ts` | Escaping, line folding, date formatting |
| `ics/ics.types.ts`, `ics/ics.constants.ts`, `ics/index.ts` | |

## Types
```ts
export enum CalendarEntryKind { Event = "event", Holiday = "holiday", TermStart = "termStart", TermEnd = "termEnd" }

export interface CalendarEntry {
  uid: string;              // "event-<id>", "term-<id>-start", "term-<id>-end"
  kind: CalendarEntryKind;
  title: string;            // "Christmas term begins"
  startsAt: string;         // ISO instant, or YYYY-MM-DD when isAllDay
  endsAt: string | null;    // same shape as startsAt; the last day, inclusive
  isAllDay: boolean;
  place: string | null;
  description: string | null;
}

export interface MonthGrid { key: string; label: string; weeks: MonthDay[][] }   // Sunday first
export interface MonthDay { date: string | null; entries: CalendarEntry[] }      // null = outside the month
```

## Rules
- `getYearRange(context)` moves here from `apps/sites/sunland/src/pages/CalendarPage/CalendarPage.utils.ts`; the page imports it.
- `buildCalendarEntries({ terms, events, context })`:
  - Events: every event that is not past, plus past ones inside the year range. Same filter as `getCalendarView`.
  - All-day events become school-local dates (`toSchoolDateString`).
  - Terms: one entry for `startsOn`, one for `endsOn`. A term with blank dates gives nothing.
  - `midtermNote` goes in the start entry's description. A value wrapped in `[...]` is left out, as is any bracketed event place or description.
  - Descriptions pass through `toPlainText`.
  - A term name without the word "term" gets it: "One" gives "Term One begins".
  - A generated term entry is dropped when an event on the same day has the same title.
  - Sorted by start.
- `buildMonthGrids({ entries, range })`: every month from the range start to the later of the range end and the last entry. An entry spanning days appears on each day.

## `.ics`
```ts
export const buildIcsCalendar = (options: {
  name: string; hostname: string; timezone: string; entries: CalendarEntry[]; now: Date;
}): string
```
- CRLF line ends; lines folded at 75 octets without splitting a UTF-8 character.
- Escape `\`, `;`, `,` and newlines in text values.
- `UID:<entry.uid>@<hostname>` stays the same between reads, so a moved event moves instead of duplicating.
- All-day: `DTSTART;VALUE=DATE`, `DTEND;VALUE=DATE` = last day + 1.
- Timed: UTC (`...Z`). No end: `ICS_DEFAULT_DURATION_MINUTES = 60`.
- Calendar headers: `VERSION:2.0`, `PRODID`, `METHOD:PUBLISH`, `X-WR-CALNAME`, `X-WR-TIMEZONE`, `REFRESH-INTERVAL;VALUE=DURATION:PT1H`, `X-PUBLISHED-TTL:PT1H`.
- `DTSTAMP` = `now`.

No new dependency. Export from `calendar/index.ts`.

## Gates
`pnpm -r typecheck && pnpm -r lint`
