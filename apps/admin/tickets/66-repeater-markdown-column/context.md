# Admin ticket 66 — Repeater Markdown column

## Parent

`tickets/46-about-redesign`

## Why

About rows hold Markdown (`body_md`). The owner decided they use `MdEditor` (via the existing `MarkdownField`), with its toolbar, not a plain textarea. `RepeaterRow` only renders `TextField` and `TextAreaField`, so a column needs a way to ask for Markdown.

## End state

- `RepeaterColumn` gains `isMarkdown?: boolean`. When set, `RepeaterRow` renders `MarkdownField` for that column (`rows` = `REPEATER_MARKDOWN_ROWS`, 3), autosaving on blur like the other fields.
- Opt-in only. **Admissions and School day are not affected** by this ticket: their columns keep `isMultiline` / text fields.
- The editor uses the full width of the row (the About cards are full width, so the toolbar has room).

## Builds on

Admin 61 (`RepeaterRow`), admin 65 (chip line). `MarkdownField` already exists in `~components/fields`.

## Technical implementation

- `RepeaterCard.types.ts`: add `isMarkdown?: boolean` to `RepeaterColumn`.
- `RepeaterCard.constants.ts`: `REPEATER_MARKDOWN_ROWS = 3`.
- `RepeaterRow.tsx`: branch order `isMarkdown` → `MarkdownField`, else `isMultiline` → `TextAreaField`, else `TextField`. Pass `label`, `tableName`, `rowId`, `field`, `effectiveValue={column.getValue(row)}`, `placeholder`, `rows`.
- **Check first** that `MdEditor` from `@kalortech/shared-components` offers only the allowed elements (bold, italic, links, lists, `###`/`####`; design system §8.6) and a compact height at `rows={3}`. `MarkdownField` takes no `inputId`, so with several rows on a page confirm labels and ids stay unique; if they collide, add `inputId` to `MarkdownField` the way `TextField` has it. If the shared editor needs a change, raise it as a shared-components ticket and stop.
- The drag handle and badge offsets from admin 65 still target the first input line; the Markdown editor's toolbar is below the label, so check the handle still lines up with the label row and adjust the constant if needed.

## QA

- [ ] A column with `isMarkdown` shows the label, a toolbar and a three-row editor
- [ ] Typing saves on blur and survives a reload
- [ ] Toolbar offers only the allowed elements
- [ ] Two rows on one page have distinct label/id pairs (clicking a label focuses its own editor)
- [ ] Read-only mode disables the editor
- [ ] Admissions and School day look and behave as before
- [ ] `pnpm --filter admin typecheck` and `npx eslint --fix` on touched files: zero warnings
