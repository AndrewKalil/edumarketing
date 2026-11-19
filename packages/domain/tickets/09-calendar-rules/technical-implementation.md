# Ticket 09 — Technical implementation

```ts
// calendar.ts
isEventPast(event: EventTimeFields, context: EventContext): boolean
isEventUpcoming(event: EventVisibilityFields, context: EventContext): boolean
sortEvents(first: EventStartField, second: EventStartField): number          // startsAt ascending
groupEventsByMonth<T extends EventStartField>(events: T[], timezone: string): EventMonthGroup<T>[]
getOverlappingTerms(terms: TermDateFields[]): TermOverlap[]

// dates.ts
zonedDateTimeToUtc(local: { year, month, day, hour, minute }, timezone: string): Date
getZonedDateTimeParts(value: string | Date, timezone: string): { year, month, day, hour, minute }
zonedDateToUtc(date: CalendarDate, timezone: string): Date                   // midnight; calls zonedDateTimeToUtc
```

`EventCategory` (`school | athletics | chapel | holiday | exam | other`) lives in `enums/enums.ts`; `ENUM_PARITY` fails typecheck if it drifts from the DB enum.

## Tests (paused)
Same cases as the SQL smoke test: all-day yesterday / today, timed ended a minute ago / ends in a minute, hidden event not upcoming, month grouping across a UTC/Nassau boundary (`2026-12-01T03:00Z` is 30 Nov), overlapping and adjacent terms, blank-date terms skipped, `zonedDateTimeToUtc` around 2027-03-14 and 2026-11-01 in America/Nassau.
