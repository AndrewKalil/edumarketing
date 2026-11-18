# Ticket 04 — QA checklist

- [ ] "Thursday 12 November", "Thu 12 Nov" and "3:00 pm" render exactly in the school's timezone
- [ ] `2026-11-12T04:30:00Z` formats as 11 Nov for Nassau
- [ ] DST start and end days: `zonedDateToUtc` returns the correct offsets (04:00Z / 05:00Z)
- [ ] `getMondayOfWeek` of a Sunday returns the previous Monday
- [ ] `getSchoolYearLabelFor` matches the SQL function for 31 Jul, 1 Aug, 1 Jan
- [ ] Parsing `"2026-11-16"` never goes through `new Date("2026-11-16")` (grep)
- [ ] Ranges: same day, across days, all-day, missing end all match the table
- [ ] Works when `en-BS` is unavailable (fallback to `en-GB` tested by stubbing `supportedLocalesOf`)
- [ ] No `moment`, `dayjs` or `date-fns` in `package.json`
- [ ] Coverage ≥ 80% (100% on the zone conversion functions)
