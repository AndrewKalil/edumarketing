# 46 — About redesign

## Summary

Build the admin About board: three sortable cards (Why families choose Sunland, Our history, Principles). Everything autosaves into the user's draft. Text in `[square brackets]` is a placeholder the school must confirm; rows holding one get a "Needs confirming" chip and the topbar shows a total.

This replaces the plan in `apps/admin/tickets/25-about` and `backend/tickets/14-about` (both written before the draft engine, `RepeaterCard` and the Admissions and Academics boards existed; both are rewritten in place, as 13 and 24 were for Academics). Where this ticket differs from `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.16 / §8.6, the old tickets and the approved mockup, this ticket wins:

| Old ticket / spec / mockup says | This project does |
|---|---|
| Backend 14 in `0014_about.sql`, tests, activity checks | Timestamped migrations (`20260101004900`…), tables and policies as in backend 12 and 13. Tests are paused |
| Old backend 14 is "standard columns" only | Same columns, plus registration with the draft engine in backend 44 (`editable_tables`, `is_child` false, `has_archive` true) |
| Seed from the old `0014` plan | `backend/seed-assets/about/about.sql`, from `sunland-website-project/content/sunland-seed.json` (`about.reasons`, `about.history`, `about.principles`), same layout as `backend/seed-assets/academics/academics.sql`. Rows get `published_at = now()` |
| Mockup: Reasons beside History, Principles three across, plain textarea | **Owner decision: every card is full width, stacked, so the Markdown editor can use the whole row.** Principles are one per row, not three across. Text fields use `MdEditor` (toolbar), not a textarea |
| Mockup: grid option on `SortableList` and `RepeaterCard` | **Dropped.** All three lists are ordinary vertical lists; reorder by drag or by the row menu, as everywhere else |
| `RepeaterRow` as built in admin 61 | Built on it. Two shared-component changes are needed first (admin 65, 66) |
| "Needs confirming" chip beside the row menu | Chip moves to a reserved line above the first label (admin 65). **Affects Admissions and School day too** |
| Placeholder-year allowance | Kept: `year_label` is free text, `[Year]` is accepted and flagged |
| Unit tests, axe | Paused project-wide |

## Markdown text: `MdEditor`

Decision (owner): use `MdEditor` through the existing `MarkdownField`, as the old ticket 25 planned. It fits because the cards are full width. A new `isMarkdown` column option makes `RepeaterRow` render it (admin 66); it is opt-in, so Admissions and School day are unchanged. The editor must offer only the allowed elements (bold, italic, links, lists, `###`/`####`; design system §8.6). The mockup's card note about Markdown ("Text can use bold, italic, links and lists. Formatting from Word or Google Docs is cleaned up when you paste.") is no longer needed to teach syntax, since the toolbar does it; it stays as a one-line note under Principles, reworded to what the editor really does with pasted text (to be checked against `MdEditor` when built).

## Shared component changes this board needs

| Change | Ticket | Also affects |
|---|---|---|
| `RepeaterRow`: "Needs confirming" chip moves to a reserved, right-aligned line above the first label; bottom padding 16 px | admin 65 | **Admissions** (all four lists) and **School day** (every timetable card). Rows grow by the reserved line and no longer change height when the chip appears or goes. Menu and drag handle are re-aligned to the first input |
| `RepeaterColumn.isMarkdown`: render `MarkdownField` in a row | admin 66 | Nothing, opt-in |

## Goals

- The office edits the three About lists on one screen, in the order the website shows them.
- Anything still unconfirmed is visible without reading every field.
- History reads like the timeline parents see: year first, then text.

## Scope

In: three tables, policies, draft-engine registration, seed, domain types, admin services, the two shared-component changes, `AboutPage`, info strip, topbar count, route wiring.

Out: page head, quote, wide photo and section headings (Page text, ticket 26); leadership (People, ticket 41-people-redesign); public About page (`apps/web/tickets/05-about`); a multi-column Principles layout; tests.

## Children

| Ticket | Folder | Description |
|---|---|---|
| 14-about | `backend/tickets/14-about` | Three tables, policies, seed (rewritten) |
| 44-about-editable-tables | `backend/tickets/44-about-editable-tables` | Register the tables with the draft engine; regenerate types |
| 16-about-types | `packages/domain/tickets/16-about-types` | `Reason`, `HistoryItem`, `Principle` |
| 65-repeater-row-layout | `apps/admin/tickets/65-repeater-row-layout` | Chip line, 16 px bottom padding, re-aligned menu and handle |
| 66-repeater-markdown-column | `apps/admin/tickets/66-repeater-markdown-column` | `isMarkdown` column option using `MarkdownField` |
| 25-about | `apps/admin/tickets/25-about` | Services, page, info strip, topbar count, route (rewritten) |

## Order

Backend 14 → backend 44 → `pnpm db:types` → domain 16 → admin 65 → admin 66 → admin 25. Admin 65 and 66 do not depend on the backend, so they can start in parallel with it.

## Rules for the build

Tests are paused. The sidebar and tokens follow `CLAUDE.md`; no hex literals in components. Each commit has at most 15 files and the format `feat - <description> (<ticket-folder>)`, for example `feat - add repeater chip line (65-repeater-row-layout)`. Split any ticket that would pass 15 files. After each admin ticket run `pnpm --filter admin typecheck` and `npx eslint --fix` on touched files, zero warnings. Backend: `pnpm db:reset`, then `pnpm db:types`.

## References

- Mockup artifact (layout superseded where the table above says so): https://claude.ai/artifact/YJBgYhs9WDUK5PtzV7Mef1
- `docs/schema.md` §2.9
- `tickets/44-admissions-redesign`, `tickets/45-academics-redesign` (board precedents), `apps/admin/tickets/61-repeater-card`
- `CLAUDE.md` → "Typography rules (admin)", "What not to add"
