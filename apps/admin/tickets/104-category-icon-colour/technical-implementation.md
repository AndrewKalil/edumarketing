# Technical implementation

## Types and service
- `services/courseCategories/courseCategories.types.ts` re-exports `CourseCategory` from domain, which gains `icon` and `colour` (domain 31); no change to the file. Regenerated DB types (backend 66) supply the columns.
- `useCourseCategories` / the draft write path: wherever the category create/rename payload is built, include `icon` and `colour`. Search with `rg "course_categories|courseCategories" apps/admin/src` and update each writer (create, rename). Reads use the overlay rows, which already carry any column.

## Dialog
`CategoryDialog.types.ts`
```ts
export interface CategoryDialogValues { name: string; icon: string | null; colour: string | null }
export interface CategoryDialogProps {
  state: CategoryDialogState | null;   // state gains icon, colour (saved values; null for a new category)
  usedColours: (string | null)[];      // colours of the other categories, for the new-category suggestion
  onConfirm: (values: CategoryDialogValues) => void;
  onCancel: () => void;
}
```
`CategoryDialog.hooks.ts`: one local `useState<CategoryDialogValues>` initialised on open from `state` (for new: `{ name: "", icon: null, colour: getNextCategoryColour(usedColours) }`). `isConfirmDisabled` = name trimmed empty, or all three equal the saved values. Change handler per field reads `event.target.name` and `.value` (the picker fields fire change events).
New child `CategoryPreview/CategoryPreview.tsx` renders the badge and the name using `resolveCategoryStyle`.
The shared badge for admin lists is `components/CategoryBadge/CategoryBadge.tsx` (icon in a `--category-<key>-bg` rounded square, `--category-<key>-fg` stroke, 32px, 8px corners); the dialog preview and `CategoryGroup` both use it.

## List
`CategoryGroup.tsx`: pass the badge into `SheetGroup`'s `title`; confirm `SheetGroup` accepts a node there (extend its `title` type to `ReactNode` if it is `string`, and keep the accessible name as the plain string).
`CoursesSection.hooks.ts`: compute `usedColours` and give it to the dialog; the confirm handler writes the change for new and for edit.

## Commands
```
npx eslint --fix <each edited file>
pnpm --filter admin typecheck
```
