# Technical implementation

## Files
```
apps/admin/src/components/fields/IconField/
  IconField.tsx            # trigger + Popover, composes the two children below
  IconField.hooks.ts       # open state, query, active cell, keyboard handlers
  IconField.types.ts
  IconField.constants.ts   # grid columns, popover width, copy
  IconGrid/IconGrid.tsx    # the grid of cells (one component per file)
  IconCell/IconCell.tsx
  index.ts
apps/admin/src/components/fields/SwatchField/
  SwatchField.tsx  SwatchField.hooks.ts  SwatchField.types.ts  SwatchField.constants.ts
  SwatchField.module.scss
  index.ts
apps/admin/src/constants/categoryIcons.tsx    # CATEGORY_ICON_COMPONENTS
```
`components/fields/index.ts` re-exports both.

## Props
```ts
export interface IconFieldProps {
  name: string;
  value: string | null;
  onChange: (event: SyntheticEvent) => void;
  isReadOnly?: boolean;
  id?: string;
}
export interface SwatchFieldProps {   // same shape; value is a CategoryColour key or null
  name: string; value: string | null; onChange: (event: SyntheticEvent) => void; isReadOnly?: boolean; id?: string;
}
```
Selecting calls `onChange(createChangeEvent({ name, value }))`. Clearing sends `null`.

## Notes
- Icon rendering: `createElement(CATEGORY_ICON_COMPONENTS[resolveCategoryIcon(name)], { size, "aria-hidden": true })`. Never import `icons` or `*` from lucide-react.
- Popover content is rendered only while open (`destroyOnHidden`) so 60 SVGs are not mounted per field.
- Handlers: `on[Action]Handler` + `useCallback`; no inline functions as props. Grid cells get a stable handler that reads the icon name from `event.currentTarget.value`.
- Swatch contrast values (tint bg, dark fg; every pair at least 4.5:1, tune after checking with the domain contrast helper in `deriveTheme.utils.ts`): red `#B42318`, orange `#B54708`, amber `#8A5A00`, green `#1B6E3C`, teal `#0E6B6B`, blue `#1D4E9E`, indigo `#4338A8`, purple `#7A2E9E`, pink `#B0245E`, slate `#3F4B5B`; bg is the fg at 14% over white (`color-mix(in srgb, var(--category-red-fg) 14%, white)`).
- No animation beyond the 100ms hover tint already allowed.

## Commands
```
npx eslint --fix <each new file>
pnpm --filter admin typecheck
```
