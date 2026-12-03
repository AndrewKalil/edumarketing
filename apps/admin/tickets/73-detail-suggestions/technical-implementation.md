# Technical implementation

## `components/RepeaterCard/RepeaterCard.types.ts`
`RepeaterColumn`: add `canFillFromDetails?: boolean` (body-like fields that may be offered a link while empty). Set it on: payment `details`, step `body_md`, required document `note`, fee `note`, reason/history/principle `body_md`.

## `components/fields/`
`TextField`, `TextAreaField`, `MarkdownField` take an optional `detailContext?: { rowTexts: (string | null)[]; canFillEmpty: boolean }`. Without it they behave as today (Settings and edit pages are unaffected). `RepeaterRow` passes it.

## New `components/fields/DetailAssist/`
Wraps one field and renders the suggestion line and the preview.
```typescript
export interface DetailAssistProps {
  value: string | null;           // the field's local value, so it reacts while typing
  context?: DetailContext;
  isMarkdown?: boolean;
  onAccept: (nextValue: string) => void;
  children: ReactNode;
}
```
- `onAccept` calls the field's `onChange({ target: { value: nextValue } })`; the existing blur commit saves it. No new save path.
- `useDetailAssist` (sibling `.hooks.ts`): reads `useSchoolDetails`, calls `getDetailSuggestion`, tracks focus and dismissal.
- The wrapper `div` handles `onFocus`, `onBlur` and `onKeyDownCapture`, so `@kalortech/shared-components` needs no change. Capture also runs before the Markdown editor's own Tab handling.

Keyboard:
| Key | With a visible suggestion | Without one |
|---|---|---|
| Tab, no modifiers, not composing | accept, `preventDefault`, `stopPropagation`; focus stays | normal |
| Shift+Tab | normal | normal |
| Esc | dismiss until the field loses focus, `stopPropagation` | normal |

After accepting, no suggestion remains for that key, so the next Tab moves on.

The suggestion is a `Button type="link" size="small"` with `onMouseDown` `preventDefault` so a click does not blur first. It is announced through an `aria-live="polite"` region. Muted text, theme tokens only.

Preview: when `getLinkedDetails(value)` is not empty, show `Shows as: <resolved text>` in `text-xs text-[color:var(--color-muted)]`.

## Needs confirming
`rowNeedsConfirming` and `countNeedingConfirmation` take `details` and test the resolved text. Update callers: `RepeaterCard.hooks.ts` (add `details` to the `useCallback` dependencies), `useAdmissionsPage`, `useAboutPage`. The course grid keeps its own check.

## Checks
`pnpm --filter admin typecheck`; `npx eslint --fix` on touched files. Check the shared `Input` and `Input.TextArea` still receive `onChange` and `onBlur` unchanged.
