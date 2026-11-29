# Ticket 25 — Technical implementation

> Rewritten for `tickets/46-about-redesign`.

## Services: `src/services/about/`

Same shape as `services/admissions`: `about.ts`, `about.types.ts`, `about.constants.ts`, `index.ts`; add `export * from "./about";` to `src/services/index.ts`.

- Constants: `ABOUT_REASONS_TABLE = "about_reasons"`, `HISTORY_ITEMS_TABLE = "history_items"`, `PRINCIPLES_TABLE = "principles"`, `ABOUT_QUERY_KEYS` (`reasons(schoolId)`, `history(schoolId)`, `principles(schoolId)`).
- Field enums (snake_case column names, as `record_change` expects): `ReasonField { Title = "title", BodyMd = "body_md" }`, `HistoryItemField { YearLabel = "year_label", BodyMd = "body_md" }`, `PrincipleField { Title = "title", BodyMd = "body_md" }`.
- Functions: `getReasons(schoolId)`, `getHistoryItems(schoolId)`, `getPrinciples(schoolId)`; each selects the school's rows ordered by `sort_order`. Types are the domain types `Reason`, `HistoryItem`, `Principle`.

## Hook lifted for reuse: `src/hooks/useOverlayTable/`

`pages/AdmissionsPage/hooks/useAdmissionTable.ts` and `pages/AcademicsPage/hooks/useAcademicsTable.ts` do the same job (live rows plus my draft, archived hidden, sorted, plus the set of rows made in this draft). About needs it a third time, so it moves to `~hooks` as `useOverlayTable` and About uses it. Migrating Admissions and Academics to it is a follow-up, not part of this ticket (keeps commits small and those boards untouched).

## Page: `src/pages/AboutPage/`

```
AboutPage/
  AboutBadges/       # "N items" tag and amber "N need confirming" tag
  AboutInfoStrip/    # Page text link + placeholder note
  hooks/
    useAboutPage.ts  # three useOverlayTable calls, itemCount, unconfirmedCount
    index.ts
  AboutPage.tsx
  AboutPage.constants.ts
  AboutPage.types.ts
  AboutPage.utils.ts
  index.ts
```

- `AboutPage.constants.ts`: `ABOUT_PAGE_COPY` (title "About", loading, description, the three card titles and descriptions, strip text, `itemCount`, `unconfirmedCount`, the Markdown note), `REASONS_COPY`, `HISTORY_COPY`, `PRINCIPLES_COPY` (`RepeaterCopy`), and `REASON_COLUMNS`, `HISTORY_COLUMNS`, `PRINCIPLE_COLUMNS`. Copy from the mockup:

  | | Reasons | History | Principles |
  |---|---|---|---|
  | Card title | Why families choose Sunland | Our history | Principles |
  | Description | One short reason per row: a title and a sentence or two. | The year is free text, so [Year] works until it is confirmed. | What the school stands for. Shown side by side on the website. |
  | Add label | Add a reason | Add a moment | Add a principle |
  | Empty | No reasons yet / Add the first reason families choose Sunland. | No history yet / Add the first moment, such as the year the school opened. | No principles yet / Add the first principle the school stands for. |
  | Removed | Reason removed. | Moment removed. | Principle removed. |
  | Fields | Title (`Faith at the centre`), Text (`One or two sentences.`) | Year (`[Year]`), What happened (`What happened that year.`) | Title (`Discipline`), Text (`One or two sentences.`) |

  Column `className`s: Title and Text are `basis-full`. History Year is `w-28 shrink-0 [&_input]:font-semibold [&_input]:tabular-nums` (110 px, semibold tabular numerals through the wrapper; no new column option) and "What happened" is `basis-full`, so it wraps below the Year. Text columns set `isMarkdown` (admin 66). Long-list warning reuses "Long lists are harder for parents to read." No literals in the page file.
- `AboutPage.utils.ts`: `normalizeReason`, `normalizeHistoryItem`, `normalizePrinciple` (missing strings become `""`, `bodyMd` as in the domain types), `getReasonName` / `getHistoryItemName` / `getPrincipleName` (title or year, falling back to the item label, for the menu's accessible name), `getNew…Values(sortOrder)` and `get…Values(row, sortOrder)` (camelCase, for add and duplicate).
- `AboutPage.tsx`: `useSetPageTitle`, `useSetTitleBadge` (`AboutBadges`), `Spin` while loading, then `BoardPage` with the strip and:

  ```
  flex flex-col gap-5
    Reasons RepeaterCard
    History RepeaterCard
    Principles RepeaterCard footer={note}
  ```

  No grid and no breakpoint: each card is full width at every size.
- `unconfirmedCount` uses `countNeedingConfirmation(rows, columns)` from `~components` per list, as Admissions does.
- Principles footer note, in `ABOUT_PAGE_COPY`: "Text can use bold, italic, links and lists." plus a sentence about pasted Word or Google Docs text. Check what `MdEditor` really does with pasted rich text and word the sentence to match; if it keeps formatting, drop the sentence.
- Info strip link: `getSchoolPath(SchoolRoutePath.PageText)` from `useCurrentSchool`, `aria-label` "Open Page text". No inline path.

## Route

- `AppRoutes.tsx`: lazy `AboutPage` (same pattern as `AcademicsPage`), inside `RequireScreen section={SectionKey.About}` on `SchoolRoutePath.About`.
- `AppRoutes.constants.ts`: remove the About entry from the placeholder list.
- `pages/index.ts`: `export * from "./AboutPage";`.

## Rules

No hex literals in components; colours are `var(--color-*)` tokens. Sentence case, no decorative eyebrows. Handlers are `on[Action]Handler` + `useCallback`. Typecheck: `pnpm --filter admin typecheck`. Lint: `npx eslint --fix` on every touched file, zero warnings.

## Commits (each at most 15 files; format `feat - <description> (<ticket-folder>)`)

1. `feat - add about services and overlay table hook (25-about)`
2. `feat - add about page, cards and route (25-about)`

Tests are paused project-wide.
