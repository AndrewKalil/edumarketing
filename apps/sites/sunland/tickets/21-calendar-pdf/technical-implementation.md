# Sunland site 21 — Technical implementation

## Files (`apps/sites/sunland/src/pages/CalendarPage/CalendarActions/`)
| File | Holds |
|---|---|
| `CalendarActions.tsx` | Menu item, busy and error states |
| `hooks/usePdfDownload.ts` | `onDownloadHandler`; loads the PDF code with `import()` |
| `calendarPdf/calendarPdf.ts` | `createCalendarPdf(options)` |
| `calendarPdf/calendarPdf.{utils,types,constants}.ts`, `index.ts` | |

## Dependency
`jspdf`, imported only inside the dynamic `import()`, so it is not in the page's first load or the pre-render.

## Page layout (US Letter, landscape: `PDF_PAGE_FORMAT`)
- Header: crest, school name, month and year.
- Grid: 7 columns, Sunday first, weeks from `buildMonthGrids`.
- Each day lists its entries (time and title); holidays shaded; term first and last days labelled.
- A cell that cannot hold everything shows "+N more", and every entry of that month is then listed on a following page. Nothing is silently dropped.
- Months with a term mid-term note show it under the grid.
- Foot of every page (`CALENDAR_COPY.pdfDisclaimer`):
  "Dates may change. This printed calendar does not update and may be out of date. For the latest dates, visit <site>/calendar or subscribe there. Printed <date>."

## Details
- Colours from the school's theme tokens; no hex literals.
- Built-in PDF font (no font files).
- Crest drawn through a canvas as PNG. If it cannot be loaded, the PDF is made without it.
- File name: `<school-slug>-calendar-<year label>.pdf`.
- Failure shows "We couldn't make the PDF. Please try again."

## Gates
`pnpm -r typecheck && pnpm -r lint && pnpm --filter sunland build`

## As built
Drawing is split into `calendarPdf.frame.ts` (header and disclaimer), `calendarPdf.month.ts` and `calendarPdf.list.ts`. The dates are read fresh when the button is pressed.
