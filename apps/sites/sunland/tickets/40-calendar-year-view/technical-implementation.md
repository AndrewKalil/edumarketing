# Sunland site 40 — Technical implementation

Paths are under `apps/sites/sunland/src/`. No new dependency.

## 1. Route and copy
- `constants/routes.ts`: `CalendarYear = "/calendar/view"`.
- `routes.tsx`: route `AppRoute.CalendarYear` → `CalendarYearPage`, `loader: loadCalendarPage`, `handle: { title: "Calendar" }`; add it to `FIXED_PATHS` so it is pre-rendered.
- The Events menu already lights up on this address (`pathname.startsWith`). No menu entry is added.
- `constants/copy/calendar.ts`:
  - `EVENTS_COPY`: add `viewYear: "View the full year"`, `thisMonth: "This month"`, `emptyMonth: "No events posted for this month yet."`; remove `noUpcoming`.
  - New `CALENDAR_YEAR_COPY`: `crumb: "Full year"`, `lede: "Every event, holiday and term date of the school year."`, `jumpLabel: "Jump to a month"`, `legendHoliday: "Holiday, school closed"`, `legendTerm: "Term date"`, `today: "Today"`, `emptyMonth: "Nothing posted for this month yet."`.

## 2. Three-month window (`pages/CalendarPage/`)

`CalendarPage.constants.ts`: `MONTH_WINDOW_SIZE = 3`.

`CalendarPage.utils.ts`:
```ts
// The keys ("2026-12") of the months to show, taken from the school year only.
export const getMonthWindow = (options: { range: YearRange; todayKey: string }): string[]
```
| Today | Months shown |
|---|---|
| Inside the year | previous, current, next |
| First month of the year | first three |
| Last month of the year | last three |
| After the year ends (summer) | last three |
| Before the year starts | first three |

A year shorter than three months shows all its months. "Today" is the school's day (`getSchoolToday`) from `useNow`.

`getCalendarView` returns one `CalendarMonth` for every key in the window, including empty ones:
```ts
export interface CalendarMonth {
  key: string;
  label: string;        // "December"
  isCurrent: boolean;
  hasPassed: boolean;   // the month is before today's month
  events: CalendarEvent[];
}
```
Events are grouped by the month they start in, as now. Holidays stay excluded. `holidays` and `terms` are unchanged. `hasUpcoming` is replaced by `hasEvents` (any non-holiday event in the school year).

## 3. Events section
- `EventsSection`: heading row with the `h2` on the left and a `Link` to `AppRoute.CalendarYear` (`ui.button ui.buttonLine`) on the right; it wraps under the heading on phones. The link is always shown.
- `hasEvents` false: the existing `EmptyNote`, without the three columns.
- `MonthBlock`: `isCurrent` gives a 3px accent rule under the heading and the "This month" label; `hasPassed` greys the heading; no events shows `emptyMonth`.
- On phones the three columns stack in date order.

## 4. Shared with the PDF
Move `getEntryText` and `getMonthNotes` from `calendarPdf.utils.ts` to `CalendarPage.utils.ts`; the PDF imports them from there. `PDF_COPY.midterm` stays where it is. `CalendarPage/index.ts` also exports `CalendarActions`, `getCalendarData`, `getEntryText`, `getMonthNotes` and `CALENDAR_QUERY_KEY`.

## 5. Full-year page (`pages/CalendarYearPage/`, new)

| Folder or file | Holds |
|---|---|
| `CalendarYearPage.tsx` | `PageHead` (parents: Calendar; current: "Full year"; title as on `/calendar`; aside: `CalendarActions`), `JumpBar`, the months |
| `CalendarYearPage.hooks.ts` | `useCalendarYearPage()` |
| `CalendarYearPage.utils.ts` | `getYearView(data, context)` |
| `CalendarYearPage.{types,constants}.ts`, `index.ts` | |
| `JumpBar/` | Month links and the legend |
| `MonthTable/` | Desktop grid |
| `MonthList/` | Phone list |
| `EntryLabel/` | One entry, styled by kind; `isSingleLine` truncates it for the grid |

`getYearView` uses `buildCalendarEntries` and `buildMonthGrids` with `getYearRange`, the same calls as the PDF, so the two always agree (including the stretch to an entry outside the school year). It precomputes everything the components show:
```ts
export interface YearDay { date: string | null; dayNumber: string; isPast: boolean; isToday: boolean; isHoliday: boolean; entries: YearEntry[] }
export interface YearEntry { uid: string; kind: CalendarEntryKind; text: string }
export interface YearMonth { key: string; label: string; shortLabel: string; isCurrent: boolean; notes: string[]; weeks: YearDay[][] }
```
The data uses `CALENDAR_QUERY_KEY`, so both pages share one cache.

### Layout
- `MonthTable`: `h2` "December 2026", then a `<table>` with `table-layout: fixed`, weekday `<th>`s Sunday first. Every day cell is the same size (128px high; contents clipped at 112px). Each entry is one line cut with an ellipsis, and the cell's `title` lists every entry, one per line, so clipped ones stay readable on hover. The phone list is not clipped. Mid-term notes under the table.
- Cells: holiday `bg-tint-1`; outside the month `bg-tint-2`; today a 2px `accent` inset ring and "Today"; past day numbers and ordinary events `text-muted`.
- Entries: event plain; holiday bold primary; term start or end white on primary.
- `MonthList` replaces the table below `narrow` (960px): only days that have entries. Both are rendered and CSS shows one, so the pre-rendered page is right on any screen.
- `JumpBar`: sticky under the masthead (`top` 88px, 72px on narrow; below the masthead's `z-40`). Links are `#month-<key>`; the current month is underlined in accent. On phones it is one row that scrolls inside itself, and the legend is hidden.
- Month blocks have `scroll-margin-top` for masthead plus bar.
- Colours are theme tokens only.

## Not included
A tooltip on touch screens (the phone list shows everything instead).
Event attachments and links are not shown in the grid; they remain in the three months on `/calendar`.

## Commits
1. `feat - show previous, current and next month on the calendar page (40-calendar-year-view)`
2. `feat - add the full-year calendar page (40-calendar-year-view)`

## Gates
`pnpm -r typecheck && pnpm -r lint && pnpm --filter sunland build` (the build log lists `pre-rendered /calendar/view`).
