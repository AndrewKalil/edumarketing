# Ticket 09 — QA checklist

- [x] `pnpm --filter @edumarketing/domain typecheck` passes, including the `EventCategory` parity check
- [ ] An all-day event dated today (school zone) is not past; yesterday is past
- [ ] A timed event that ended a minute ago is past; one ending in a minute is not
- [ ] A hidden event is never upcoming
- [ ] `2026-12-01T03:00:00Z` groups under November 2026 for Nassau
- [ ] Terms 24 Aug to 11 Dec and 11 Dec to 20 Mar overlap; blank-date terms do not
- [ ] `zonedDateTimeToUtc` round-trips with `getZonedDateTimeParts` on both DST days
