# Technical implementation

## `hooks/useDetailText.ts`
```typescript
// Turns list text into what visitors read, using the school's published details.
export const useDetailText = (): { toText: (text: string) => string; toMarkdown: (text: string) => string };
```
Both call `resolveSchoolDetails` with `useSchool()` (which already carries `phone`, `email`, `officeHours`, `address`); `toMarkdown` sets `isMarkdown`. Memoise with `useCallback`.

## Apply in
| Component | Fields |
|---|---|
| `ResourcesPage/FeesAndForms` | title, details |
| `AdmissionsPage/Steps` | title, bodyMd (Markdown) |
| `AdmissionsPage/BringList` | label, note |
| `AdmissionsPage/KeyDates` | label, dateText |
| `AdmissionsPage/FeesTable` | level, amountText, note |
| `AboutPage/ReasonsSection` | title, bodyMd (Markdown) |
| `AboutPage/HistorySection` | yearLabel, bodyMd (Markdown) |
| `AboutPage/PrinciplesSection` | title, bodyMd (Markdown) |
| `AcademicsPage/Timetable` | timeText, activity |

Check each list for logic that reads the raw text (sorting, keys, grouping) and for any second place that renders the same rows.

## Checks
`pnpm --filter sunland typecheck`; `npx eslint --fix` on touched files; `pnpm --filter sunland build`, then search `dist/` for `{phone}`, `{email}`, `{office hours}` and `{address}`: no matches in visible HTML (the hydration script keeps the raw text).
