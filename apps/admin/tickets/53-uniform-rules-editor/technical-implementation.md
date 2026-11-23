# Admin ticket 53 — Technical implementation

## Files

| File | Change |
|---|---|
| `apps/admin/package.json` | add `@tiptap/react`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/markdown` (pinned 3.35.0) |
| `src/components/fields/RichRulesField/RichRulesField.tsx` | field: `FormControlLabel` + editor + toolbar + preview toggle; uses `useAutosaveField<string \| null>` with `mode: AutosaveMode.Blur`, `normalize: emptyToNull` |
| `src/components/fields/RichRulesField/RichRulesField.types.ts` | props: `AutosaveFieldBaseProps` plus `effectiveValue: string \| null` |
| `src/components/fields/RichRulesField/RichRulesField.constants.ts` | `RICH_RULES_COPY`, tiptap extension list, `RICH_RULES_UNSUPPORTED_PATTERNS` |
| `src/components/fields/RichRulesField/RichRulesField.utils.ts` | `hasUnsupportedMarkdown(markdown)`, `isSameMarkdown(a, b)` (normalises bullets, line endings, trailing spaces) |
| `src/components/fields/RichRulesField/RichRulesField.hooks.ts` | `useRichRulesEditor`: builds the editor, loads Markdown, emits Markdown only on user edits |
| `src/components/fields/RichRulesField/RulesToolbar/` | five toggle buttons, `aria-pressed`, tooltips |
| `src/components/fields/RichRulesField/RulesPreview/` | `react-markdown` with `skipHtml` and the element whitelist, inside a disclosure |
| `src/components/fields/index.ts` | export `RichRulesField` |
| `src/pages/UniformsPage/UniformGroupCard/UniformGroupCard.tsx` | use `RichRulesField`; fall back to `MarkdownField` when `hasUnsupportedMarkdown(rulesMd)` |
| `src/pages/UniformsPage/UniformsPage.constants.ts` | new hint, legacy note; remove `UNIFORM_RULES_ROWS` if unused |

## No-rewrite guard (the part that protects existing data)

1. Editor content is set from `value` once per group id, and again only when `effectiveValue` changes from outside (draft restore, undo in Review).
2. `onUpdate` fires `onChange(markdown)` only when `transaction.docChanged` came from a user transaction (not from `setContent`). Load uses `setContent(markdown, { emitUpdate: false })`.
3. On blur, call `onBlur` only if `!isSameMarkdown(editorMarkdown, effectiveValue)`. A group opened and blurred without edits writes nothing.
4. `hasUnsupportedMarkdown` checks the stored text for: lines starting with `#`, `|` table rows, ``` fences, `![`, `<` tags, `- [ ]`/`- [x]`, and indented code. A hit means the legacy `MarkdownField` renders instead.

## Notes

- `autofocus` off. The editor is `role="textbox"` with `aria-multiline` and a label tied to the `FormControlLabel`.
- Read-only: `editor.setEditable(!(isReadOnly || isContextReadOnly))`, toolbar disabled.
- Link button prompts with an inline popover (not `window.prompt`), https only, opens the same way the public whitelist expects.
- Editor styles in `RichRulesField.module.scss` using `@apply` tokens, with `--color-*` variables only. No hex.
- Do not touch `MdEditor`, `MarkdownField`, Events or Announcements.

## Commands

`pnpm install`, `pnpm -r typecheck`, `npx eslint --fix <each changed file>` (zero warnings).
