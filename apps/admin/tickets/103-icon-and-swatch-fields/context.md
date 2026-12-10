# Admin 103 — Icon picker and swatch fields

## Parent
`tickets/72-courses-page/context.md`

## Why
Staff choose an icon and a colour for each course category. The `IconInput` in `@kalortech/shared-components` is unreliable and offers thousands of icons, most irrelevant to a school. Two small, reusable controls replace it for this job.

## End state
Two controls in `apps/admin/src/components/fields/`, following the `FieldProps` contract (`onChange` always fires a `ChangeEvent`, built with `createChangeEvent`):

- **`IconField`**: a trigger button showing the current icon (or the default, dimmed, when empty) and its label. It opens a popover (antd `Popover`; a bottom sheet under 640px, as other admin popovers do) holding a search box and a grid of the curated icons from `@edumarketing/domain` (`CATEGORY_ICONS`, `searchCategoryIcons`). One click selects and closes. Empty search shows all. No match shows "No icon matches "x"".
  - Keyboard: the trigger opens on Enter/Space; focus moves to the search box; ArrowDown goes to the grid; arrows move by cell; Enter selects; Escape closes and returns focus to the trigger. Each cell is a button with `aria-label` (the icon's label) and `aria-pressed` for the selected one.
  - A "Use default" text button clears the choice (value `null`).
- **`SwatchField`**: a row of 12 round-cornered swatches (8px corners, not circles) for `CategoryColour`, each with its tint background and foreground from the site-independent admin tokens, a visible check on the selected one, `role="radiogroup"` with arrow-key navigation and a tooltip with the colour's name. Brand and Accent show the school's current brand colours.
- Both support `isReadOnly` (trigger shown, popover disabled; swatches not focusable) like the other fields.

The icon name → component map is `apps/admin/src/constants/categoryIcons.tsx`: `Record<CategoryIconName, LucideIcon>`. A name missing from lucide fails `tsc`.

The 12 colour token pairs (`--category-<key>-bg`, `--category-<key>-fg`) are defined in `apps/admin/src/styles/theme-defaults.scss` (hex allowed there; Brand and Accent derive from `--color-primary` and `--color-accent`).

## Builds on
`components/fields/` siblings (`SelectField`, `SwitchField`) for the prop shape, `@kalortech/shared-logic` `createChangeEvent`, `components/fields/DetailAssist` is not related. Needs domain 31.
